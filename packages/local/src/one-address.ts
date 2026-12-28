import { isLocalHost } from '@contentskills/shared';
import { createServer, request as ask, type IncomingMessage, type Server, type ServerResponse } from 'node:http';

/**
 * Everything the browser needs, at one address (http://localhost:3000).
 *
 * The Claude app can show the studio beside the chat, and its browser reaches the one address a page came from and
 * nothing else, not even another port of this computer. So the web app, the API, the files and the live preview all
 * answer here, and this sends each request to the one it is for:
 *   /_api/…                       the API and the files it hands out
 *   the preview's own folders     the preview service, whose pages run sandboxed (packages/preview/src/passes.ts)
 *   anything else                 the web app
 */
type Handler = (request: IncomingMessage, response: ServerResponse) => void;
export const API_PREFIX = '/_api';
/** What this sends with everything it passes to the web app, which answers nobody else (next.config.ts). */
export const FRONT_HEADER = 'x-studio-front';

/**
 * Whether the preview answers this path. The web app has pages under /library and /projects too, and they never
 * collide: a page is a name (/projects/my-video), and what the preview serves there is a file (/library/…/clip.mp4) or
 * is inside a project (/projects/<pass>/storyboard.json).
 */
export const isPreviewPath = (path: string) =>
  /^\/(start|library-start)$/.test(path) ||
  /^\/(pipeline|dashboard|embed|style)\//.test(path) ||
  /^\/api\/(settings$|projects(\/|$))/.test(path) ||
  /^\/projects\/[^/]+\/./.test(path) ||
  /^\/library\/.*\.[A-Za-z0-9]+$/.test(path);

/** Whether this address (a page's, or its origin) is on the very address asked, port included. */
const isFromHere = (request: IncomingMessage, address: string | undefined) => {
  try {
    return new URL(address ?? '').host === request.headers.host;
  } catch {
    return false;
  }
};

/**
 * The web app's scripts carry the token the person's own browser calls the API with. They are given to the app's own
 * pages only: a sandboxed preview page, or a page of any website, asks as another site and is refused.
 */
const mayHaveScripts = (request: IncomingMessage) => {
  const from = request.headers['sec-fetch-site'];
  if (from !== undefined) return from === 'same-origin' || from === 'none';
  // An older browser does not say. It does say which page asked, and a page elsewhere cannot name one of ours.
  return isFromHere(request, request.headers.referer);
};
const namesScripts = (path: string) => {
  try {
    return /[/\\]_next([/\\]|$)/.test(decodeURIComponent(path));
  } catch {
    return true;
  }
};

export function buildOneAddress(options: { api: Handler; preview: Handler; pagesPort: number; host: string; frontKey: string }): Server {
  const refuse = (response: ServerResponse, status: number, text: string): void => {
    response.writeHead(status, { 'content-type': 'text/plain; charset=utf-8', 'x-content-type-options': 'nosniff' }).end(text);
  };

  const server = createServer((request, response): void => {
    if (!isLocalHost(request.headers.host)) return refuse(response, 403, 'This PosteAhora Studio runs on one computer and only answers at its own address there (localhost).');
    const url = request.url ?? '/';
    const path = url.split('?')[0]!;
    if (path.startsWith(`${API_PREFIX}/`)) {
      request.url = url.slice(API_PREFIX.length);
      return options.api(request, response);
    }
    if (isPreviewPath(path)) return options.preview(request, response);
    if (namesScripts(path) && !mayHaveScripts(request)) return refuse(response, 403, 'This is only for the studio’s own pages.');

    const onward = ask({ host: options.host, port: options.pagesPort, method: request.method, path: url, headers: { ...request.headers, [FRONT_HEADER]: options.frontKey } }, (answer) => {
      response.writeHead(answer.statusCode ?? 502, answer.headers);
      answer.pipe(response);
      answer.on('error', () => response.destroy());
    });
    onward.on('error', () => (response.headersSent ? response.destroy() : refuse(response, 502, 'The studio is still starting. Reload this page in a moment.')));
    response.on('close', () => onward.destroy());
    request.pipe(onward);
  });
  // A long video takes as long as it takes to be stored.
  server.requestTimeout = 0;

  // Next's own connection to an open page while it runs in development.
  server.on('upgrade', (request, socket, head) => {
    if (!isLocalHost(request.headers.host) || !isFromHere(request, request.headers.origin)) {
      socket.destroy();
      return;
    }
    const onward = ask({ host: options.host, port: options.pagesPort, method: request.method, path: request.url, headers: { ...request.headers, [FRONT_HEADER]: options.frontKey } });
    onward.on('upgrade', (answer, upstream, first) => {
      const lines = [];
      for (let i = 0; i < answer.rawHeaders.length; i += 2) lines.push(`${answer.rawHeaders[i]}: ${answer.rawHeaders[i + 1]}`);
      socket.write(`HTTP/1.1 101 Switching Protocols\r\n${lines.join('\r\n')}\r\n\r\n`);
      if (first.length > 0) socket.write(first);
      if (head.length > 0) upstream.write(head);
      upstream.pipe(socket).pipe(upstream);
      upstream.on('error', () => socket.destroy());
      socket.on('error', () => upstream.destroy());
    });
    onward.on('response', () => socket.destroy());
    onward.on('error', () => socket.destroy());
    socket.on('error', () => onward.destroy());
    onward.end();
  });
  return server;
}
