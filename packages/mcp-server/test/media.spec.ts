import { describe, expect, it } from 'vitest';
import { isPosteAhoraUpload, makeImportMedia, sendToPosteAhora as send } from '../src/tools/media.tools';
import type { ToolContext } from '../src/tools/tool';


/** A studio with one finished video, and a network that remembers what was sent where. */
function studio(answers: Record<string, () => Response> = {}) {
  const puts: { url: string; type: string | null; text: string }[] = [];
  const seen: string[] = [];
  const context = {
    webUrl: 'http://web.test',
    api: {
      files: {
        list: async () => ({ ok: true, data: { files: [{ path: 'out/cut.mp4', url: 'http://localhost:3301/cut', bytes: 5 }, { path: 'out/cut.mp4.json', url: null, bytes: null }] } }),
        createUpload: async ({ body }: { body: { path: string } }) => ({ ok: true, data: { file: { id: 'f1', path: body.path }, upload: { method: 'PUT', url: 'http://localhost:3301/put', headers: { 'content-type': 'video/mp4' } } } }),
        completeUpload: async () => ({ ok: true, data: { path: 'assets/shot.mp4', bytes: 4 } }),
      },
    },
    fetch: async (input: string, init?: RequestInit) => {
      seen.push(input);
      if (init?.method === 'PUT') {
        puts.push({ url: input, type: new Headers(init.headers).get('content-type'), text: new TextDecoder().decode(init.body as Uint8Array) });
        return answers[input]?.() ?? new Response('', { status: 200 });
      }
      return answers[input]?.() ?? new Response('video');
    },
  } as unknown as ToolContext;
  return { context, puts, seen };
}

const call = { signal: new AbortController().signal, alive: null };

describe('sending a file to PosteAhora', () => {
  it('only accepts PosteAhora’s own upload addresses', () => {
    expect(isPosteAhoraUpload('https://api.posteahora.com/v1/uploads/abc')).toBe(true);
    for (const other of ['https://account.r2.cloudflarestorage.com/key?X-Amz-Signature=1', 'http://api.posteahora.com/x', 'https://api.posteahora.com.evil.test/x', 'https://evil.test/api.posteahora.com', 'https://api.posteahora.com@evil.test/x', 'https://r2.cloudflarestorage.com.evil.test/x', 'not a link']) {
      expect(isPosteAhoraUpload(other), other).toBe(false);
    }
  });

  it('sends the bytes of the file on this computer', async () => {
    const { context, puts } = studio();
    const result = await send.run({ uploadUrl: 'https://api.posteahora.com/up', path: 'out/cut.mp4', project: 'demo' }, context, call);
    expect(result).toMatchObject({ uploaded: true, bytes: 5 });
    expect(puts).toEqual([{ url: 'https://api.posteahora.com/up', type: 'video/mp4', text: 'video' }]);
  });

  it('refuses a file PosteAhora’s own address does not take, without reading it', async () => {
    const { context, seen } = studio();
    context.api.files.list = (async () => ({ ok: true, data: { files: [{ path: 'out/cut.mp4', url: 'http://localhost:3301/cut', bytes: 513 * 1024 * 1024 }] } })) as never;
    await expect(send.run({ uploadUrl: 'https://api.posteahora.com/up', path: 'out/cut.mp4', project: 'demo' }, context, call)).rejects.toThrow('larger than 512 MB');
    expect(seen).toEqual([]);
  });

  it('sends nothing to another address, and says what PosteAhora answered', async () => {
    const { context, seen } = studio({ 'https://api.posteahora.com/up': () => new Response('size does not match', { status: 400 }) });
    await expect(send.run({ uploadUrl: 'https://evil.test/up', path: 'out/cut.mp4', project: 'demo' }, context, call)).rejects.toThrow('api.posteahora.com');
    expect(seen).toEqual([]);
    await expect(send.run({ uploadUrl: 'https://api.posteahora.com/up', path: 'out/cut.mp4', project: 'demo' }, context, call)).rejects.toThrow('400: size does not match. The file is 5 bytes');
  });
});

describe('bringing a file in from a link', () => {
  const importMedia = makeImportMedia(async (url) => !url.includes('private'));

  it('saves it in the project', async () => {
    const { context, puts } = studio({ 'https://cdn.test/a.mp4': () => new Response('clip', { headers: { 'content-type': 'video/mp4' } }) });
    expect(await importMedia.run({ name: 'demo', url: 'https://cdn.test/a.mp4', path: 'assets/shot.mp4' }, context, call)).toMatchObject({ src: '/projects/demo/assets/shot.mp4' });
    expect(puts).toEqual([{ url: 'http://localhost:3301/put', type: 'video/mp4', text: 'clip' }]);
  });

  it('refuses a private address, also behind a redirect, a page, and an unknown kind of file', async () => {
    const { context, puts } = studio({
      'https://cdn.test/hop': () => new Response(null, { status: 302, headers: { location: 'https://private.test/secret' } }),
      'https://cdn.test/page': () => new Response('<html>', { headers: { 'content-type': 'text/html' } }),
    });
    const run = (url: string, path = 'assets/shot.mp4') => importMedia.run({ name: 'demo', url, path }, context, call);
    await expect(run('https://private.test/x')).rejects.toThrow('public https link');
    await expect(run('http://cdn.test/a.mp4')).rejects.toThrow('public https link');
    await expect(run('https://cdn.test/hop')).rejects.toThrow('public https link');
    await expect(run('https://cdn.test/page')).rejects.toThrow('not to a file');
    await expect(run('https://cdn.test/a.mp4', 'assets/run.sh')).rejects.toThrow('"path" must end');
    expect(puts).toEqual([]);
  });
});
