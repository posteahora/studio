import { createHash } from 'node:crypto';
import { mkdtemp, rename, rm, truncate, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { localTools, tools } from '../src/tools';
import { addFile, isOnDisk } from '../src/tools/local.tools';
import type { ToolContext } from '../src/tools/tool';

let home: string;
let stored: { url: string; type: string | null; text: string }[];
let context: ToolContext;

beforeEach(async () => {
  home = await mkdtemp(join(tmpdir(), 'add-file-'));
  stored = [];
  context = {
    webUrl: 'http://web.test',
    thisComputer: { fileOf: () => null },
    api: {
      files: {
        createUpload: async ({ body }: { body: { path: string } }) => ({ ok: true, data: { file: { id: 'f1', path: body.path }, upload: { url: 'http://localhost:3301/put', headers: { 'content-type': 'video/mp4' } } } }),
        completeUpload: async () => ({ ok: true, data: { path: 'raw/take.mp4', bytes: 4, status: 'ready' } }),
      },
    },
    fetch: async (url: string, init: RequestInit) => {
      stored.push({ url, type: new Headers(init.headers).get('content-type'), text: await new Response(init.body).text() });
      return new Response('');
    },
  } as unknown as ToolContext;
});
afterEach(() => rm(home, { recursive: true, force: true }));

const sha = (text: string) => createHash('sha256').update(text).digest('hex');
const add = (file: string, contents: string, path = 'raw/take.mp4') => addFile.run({ name: 'demo', file, sha256: sha(contents), path }, context, { signal: new AbortController().signal, alive: null });

describe('adding a file from this computer', () => {
  it('saves a file the agent can read', async () => {
    const file = join(home, 'Мой дубль 1.mp4');
    await writeFile(file, 'clip');
    expect(await add(file, 'clip')).toMatchObject({ path: 'raw/take.mp4', use: 'projects/demo/raw/take.mp4' });
    expect(stored).toEqual([{ url: 'http://localhost:3301/put', type: 'video/mp4', text: 'clip' }]);
  });

  it('refuses a file the agent cannot show it has read, in the same words as one that is not there', async () => {
    const file = join(home, 'secret.txt');
    await writeFile(file, 'a secret');
    const why = async (path: string) => String(await add(path, 'a guess').catch((error: Error) => error.message)).replaceAll(path, '<file>');
    expect(await why(file)).toContain('does not have that SHA-256');
    expect(await why(join(home, 'missing.txt'))).toBe(await why(file));
    expect(await why(home)).toBe(await why(file));
    expect(await why('secret.txt')).toBe(await why(file));
    expect(stored).toEqual([]);
  });

  it('opens nothing on another computer', () => {
    for (const file of ['\\\\evil.test\\s\\x.mp4', '//evil.test/s/x.mp4', '\\\\?\\UNC\\evil.test\\s\\x.mp4', '\\\\.\\pipe\\x', '\\x.mp4', 'C:x.mp4', 'x.mp4']) {
      expect(isOnDisk(file, 'win32'), file).toBe(false);
      expect(isOnDisk(file, 'darwin'), file).toBe(false);
    }
    expect(isOnDisk('C:\\Users\\ana\\take.mp4', 'win32')).toBe(true);
    expect(isOnDisk('/Users/ana/take.mp4', 'darwin')).toBe(true);
  });

  it('stores what it checked, also when another file takes its place meanwhile', async () => {
    const file = join(home, 'take.mp4');
    await writeFile(file, 'clip');
    await writeFile(join(home, 'secret.txt'), 'a secret');
    const { createUpload } = context.api.files;
    context.api.files.createUpload = (async (input: Parameters<typeof createUpload>[0]) => {
      await rename(join(home, 'secret.txt'), file);
      return createUpload(input);
    }) as typeof createUpload;
    await add(file, 'clip');
    expect(stored.map(({ text }) => text)).toEqual(['clip']);
  });

  it('refuses an empty file, one over 4 GB and one that is not media', async () => {
    const file = join(home, 'take.mp4');
    await writeFile(file, '');
    await expect(add(file, '')).rejects.toThrow('is empty');
    await truncate(file, 4 * 1024 ** 3 + 1);
    await expect(add(file, '')).rejects.toThrow('larger than 4 GB');
    await expect(add(file, '', 'raw/run.sh')).rejects.toThrow('"path" must end');
    expect(stored).toEqual([]);
  });

  it('is not offered by a hosted service, and does nothing there', async () => {
    expect(tools.map((tool) => tool.name)).not.toContain('contentskills_add_file');
    expect(localTools.map((tool) => tool.name)).toEqual(['contentskills_add_file']);
    delete context.thisComputer;
    await expect(add(join(home, 'take.mp4'), 'clip')).rejects.toThrow('own computer');
  });
});
