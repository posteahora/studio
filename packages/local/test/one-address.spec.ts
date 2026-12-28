import { createServer, request as ask, type Server } from 'node:http';
import type { AddressInfo } from 'node:net';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { buildOneAddress, isPreviewPath } from '../src/one-address';

let pages: Server;
let front: Server;
let port: number;
const listen = (server: Server) => new Promise<number>((done) => server.listen(0, '127.0.0.1', () => done((server.address() as AddressInfo).port)));

beforeAll(async () => {
  pages = createServer((request, response) => {
    if (request.headers['x-studio-front'] !== 'front-key') return void response.writeHead(404).end();
    let sent = 0;
    request.on('data', (chunk: Buffer) => (sent += chunk.length));
    request.on('end', () => response.writeHead(200, { 'x-host': request.headers.host ?? '' }).end(`page ${request.url} ${sent}`));
  });
  pages.on('upgrade', (_request, socket) => socket.end('HTTP/1.1 101 Switching Protocols\r\nupgrade: websocket\r\nconnection: upgrade\r\n\r\nhello'));
  front = buildOneAddress({
    api: (request, response) => response.end(`api ${request.url}`),
    preview: (request, response) => response.end(`preview ${request.url}`),
    pagesPort: await listen(pages),
    host: '127.0.0.1',
    frontKey: 'front-key',
  });
  port = await listen(front);
});
afterAll(() => {
  front.close();
  pages.close();
});

const get = (path: string, headers: Record<string, string> = {}, body?: Buffer) =>
  new Promise<{ status: number; text: string }>((done, fail) => {
    const sent = ask({ host: '127.0.0.1', port, path, method: body ? 'POST' : 'GET', headers: { host: 'localhost:3000', ...headers } }, (answer) => {
      let text = '';
      answer.on('data', (chunk: Buffer) => (text += chunk.toString()));
      answer.on('end', () => done({ status: answer.statusCode ?? 0, text }));
    });
    sent.on('error', fail);
    sent.end(body);
  });

describe('one address', () => {
  it('sends each request to what answers it', async () => {
    expect((await get('/_api/v1/projects?limit=2')).text).toBe('api /v1/projects?limit=2');
    for (const path of ['/start?token=x', '/library-start?token=x&to=y', '/pipeline/draft/?project=a', '/embed/caption.html', '/api/settings', '/style/profile.json', '/library/_shared/stage.html?theme=a', '/library/themes/index.json', '/library/ui/claude/kit.js', '/projects/project-abc/voice/voice.json']) {
      expect((await get(path)).text, path).toBe(`preview ${path}`);
    }
    for (const path of ['/', '/projects/my-video', '/projects/my-video/', '/library', '/library/modern?category=captions', '/library/ui/claude', '/settings', '/fonts/Inter-Variable.ttf']) {
      expect((await get(path)).text, path).toBe(`page ${path} 0`);
    }
    expect((await get('/settings', {}, Buffer.alloc(300_000))).text).toBe('page /settings 300000');
    expect(isPreviewPath('/pipelines')).toBe(false);
  });

  it('answers only a request that names this computer', async () => {
    for (const path of ['/', '/_api/health', '/library/themes/index.json', '/_next/static/chunks/app.js']) expect((await get(path, { host: 'evil.example:3000' })).status, path).toBe(403);
  });

  it('gives the app’s scripts, which carry this install’s token, to the app’s own pages only', async () => {
    const script = '/_next/static/chunks/app.js';
    expect((await get(script, { 'sec-fetch-site': 'same-origin' })).status).toBe(200);
    // A browser that does not say where from: the page it names decides.
    expect((await get(script, { referer: 'http://localhost:3000/settings' })).status).toBe(200);
    expect((await get(script, { referer: 'https://evil.example/' })).status).toBe(403);
    expect((await get(script, { referer: 'http://localhost:9977/' })).status).toBe(403);
    expect((await get(script)).status).toBe(403);
    for (const path of [script, '/%5fnext/static/chunks/app.js', '/x/..%2f_next/static/chunks/app.js']) {
      for (const from of ['cross-site', 'same-site']) expect((await get(path, { 'sec-fetch-site': from })).status, `${path} ${from}`).toBe(403);
    }
  });

  it('passes on a page’s live connection, and refuses one from a page elsewhere or a sandboxed one', async () => {
    const connect = (origin: string) =>
      new Promise<string>((done) => {
        const sent = ask({ host: '127.0.0.1', port, path: '/_next/webpack-hmr', headers: { host: 'localhost:3000', origin, connection: 'upgrade', upgrade: 'websocket' } });
        sent.on('upgrade', (_answer, socket, head) => {
          let text = head.toString();
          socket.on('data', (chunk: Buffer) => (text += chunk.toString()));
          socket.on('end', () => done(text));
        });
        sent.on('error', () => done('refused'));
        sent.end();
      });
    expect(await connect('http://localhost:3000')).toBe('hello');
    expect(await connect('https://evil.example')).toBe('refused');
    expect(await connect('http://localhost:9977')).toBe('refused');
    expect(await connect('null')).toBe('refused');
  });
});
