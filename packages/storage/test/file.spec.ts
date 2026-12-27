import { linkSync, mkdirSync, mkdtempSync, readFileSync, rmSync, symlinkSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { createFileStorage, type FileStorage } from '../src';

let base: string;
let storage: FileStorage;
const outside = () => join(base, 'outside');

beforeEach(() => {
  base = mkdtempSync(join(tmpdir(), 'storage-'));
  mkdirSync(outside());
  writeFileSync(join(outside(), 'secret.txt'), 'secret');
  // The data folder itself may be a link: people keep it on another disk.
  mkdirSync(join(base, 'disk'));
  symlinkSync(join(base, 'disk'), join(base, 'data'), 'junction');
  storage = createFileStorage({ dir: join(base, 'data'), baseUrl: 'http://localhost/files', secret: 's' });
});
afterEach(() => rmSync(base, { recursive: true, force: true }));

describe('storage in a folder', () => {
  it('keeps, copies and removes a file', async () => {
    await storage.putText('u/a/one.txt', 'one', 'text/plain');
    await storage.copy('u/a/one.txt', 'u/b/two.txt');
    expect(await storage.readText('u/b/two.txt')).toBe('one');
    await storage.remove(['u/b/two.txt', 'u/b/never-there.txt']);
    expect(await storage.size('u/b/two.txt')).toBeNull();
  });

  it('refuses a name that leaves the folder', () => {
    expect(() => storage.fileOf('../outside/secret.txt')).toThrow('not a file of this storage');
  });

  it.each([
    ['a file', 'u/a/linked.txt', () => symlinkSync(join(outside(), 'secret.txt'), join(base, 'disk/u/a/linked.txt'))],
    ['a folder', 'u/linked/secret.txt', () => symlinkSync(outside(), join(base, 'disk/u/linked'), 'junction')],
  ])('neither reads nor writes through a link in place of %s', async (_, key, plant) => {
    await storage.putText('u/a/one.txt', 'one', 'text/plain');
    plant();
    const taken = join(base, 'taken.txt');
    await expect(storage.copy(key, 'u/a/copy.txt')).rejects.toThrow('is a link to another place');
    await expect(storage.downloadTo(key, taken)).rejects.toThrow('is a link to another place');
    expect(await storage.readText(key)).toBeNull();
    expect(await storage.size(key)).toBeNull();
    await expect(storage.putText(key, 'changed', 'text/plain')).rejects.toThrow('is a link to another place');
    await expect(storage.uploadFrom(key, join(outside(), 'secret.txt'), 'text/plain')).rejects.toThrow('is a link to another place');
    await expect(storage.copy('u/a/one.txt', key)).rejects.toThrow('is a link to another place');
    expect(readFileSync(join(outside(), 'secret.txt'), 'utf8')).toBe('secret');
  });

  it('changes nothing outside when it writes over a hard link', async () => {
    await storage.putText('u/a/one.txt', 'one', 'text/plain');
    linkSync(join(outside(), 'secret.txt'), join(base, 'disk/u/a/hard.txt'));
    await storage.putText('u/a/hard.txt', 'mine', 'text/plain');
    expect(await storage.readText('u/a/hard.txt')).toBe('mine');
    expect(readFileSync(join(outside(), 'secret.txt'), 'utf8')).toBe('secret');
  });

  it('removes a link, never what it points to', async () => {
    await storage.putText('u/a/one.txt', 'one', 'text/plain');
    symlinkSync(join(outside(), 'secret.txt'), join(base, 'disk/u/a/linked.txt'));
    symlinkSync(outside(), join(base, 'disk/u/linked'), 'junction');
    await storage.remove(['u/a/linked.txt']);
    expect(await storage.size('u/a/linked.txt')).toBeNull();
    await storage.remove(['u/linked/secret.txt']);
    expect(readFileSync(join(outside(), 'secret.txt'), 'utf8')).toBe('secret');
  });
});
