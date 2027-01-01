import { createHmac, randomUUID, timingSafeEqual } from 'node:crypto';
import { lstatSync } from 'node:fs';
import { copyFile, mkdir, readFile, rename, rm, stat, writeFile } from 'node:fs/promises';
import { dirname, join, normalize, sep } from 'node:path';
import { MAX_TEXT_BYTES, type ObjectStorage } from './types';

export interface FileStorage extends ObjectStorage {
  /** The file an object is kept in. Throws for a key that would leave the folder, by its name or through a link in it. */
  fileOf(key: string): string;
  /** Whether a link this storage handed out is genuine and still good. */
  allows(method: 'GET' | 'PUT', key: string, expires: string | undefined, signature: string | undefined): boolean;
}

/**
 * Object storage in a folder on this computer, for running the whole service on one machine: the same
 * contract as the hosted one. Links are signed and time-limited like the hosted ones; whoever serves them
 * (the local server) asks `allows` before reading or writing a byte.
 */
export function createFileStorage(options: { dir: string; baseUrl: string; secret: string; now?: () => number }): FileStorage {
  const root = normalize(options.dir);
  const now = options.now ?? Date.now;
  /** The storage never makes a link itself, so one in it was put there to read or write a file somewhere else. */
  const linkIn = (path: string) => {
    for (let at = path; at.startsWith(root + sep); at = dirname(at)) if (lstatSync(at, { throwIfNoEntry: false })?.isSymbolicLink()) return at;
    return null;
  };
  const inside = (key: string) => {
    const file = normalize(join(root, key));
    if (!file.startsWith(root + sep) || key.includes('\0')) throw new Error('That is not a file of this storage.');
    return file;
  };
  const fileOf = (key: string) => {
    const file = inside(key);
    const link = linkIn(file);
    if (link) throw new Error(`"${link}" is a link to another place, not a file of the studio. Remove the link and try again.`);
    return file;
  };
  const sign = (method: string, key: string, expires: number) => createHmac('sha256', options.secret).update(`${method}\n${key}\n${expires}`).digest('base64url');
  const link = (method: 'GET' | 'PUT', key: string, seconds: number) => {
    const expires = Math.floor(now() / 1000) + seconds;
    return `${options.baseUrl.replace(/\/+$/, '')}/${key.split('/').map(encodeURIComponent).join('/')}?expires=${expires}&signature=${sign(method, key, expires)}`;
  };
  /** Written beside the old file and put in its place: what else shares the old one's contents (a hard link) keeps them. */
  const replace = async (key: string, write: (file: string) => Promise<unknown>) => {
    const file = fileOf(key);
    await mkdir(dirname(file), { recursive: true });
    const fresh = `${file}.${randomUUID()}.new`;
    try {
      await write(fresh);
      await rename(fresh, file);
    } catch (error) {
      await rm(fresh, { force: true });
      throw error;
    }
  };

  return {
    fileOf,
    allows(method, key, expires, signature) {
      const until = Number(expires);
      if (!signature || !Number.isFinite(until) || until * 1000 < now()) return false;
      const [given, wanted] = [Buffer.from(signature), Buffer.from(sign(method, key, until))];
      return given.length === wanted.length && timingSafeEqual(given, wanted);
    },
    async createUploadTarget(key, contentType) {
      return { url: link('PUT', key, 3600), method: 'PUT', headers: { 'content-type': contentType } };
    },
    async createDownloadUrl(key, expiresInSeconds) {
      return link('GET', key, expiresInSeconds);
    },
    async size(key) {
      try {
        const info = await stat(fileOf(key));
        return info.isFile() ? info.size : null;
      } catch {
        return null;
      }
    },
    async readText(key) {
      try {
        if ((await stat(fileOf(key))).size > MAX_TEXT_BYTES) return null;
        return await readFile(fileOf(key), 'utf8');
      } catch {
        return null;
      }
    },
    async downloadTo(key, file) {
      await mkdir(dirname(file), { recursive: true });
      await copyFile(fileOf(key), file);
    },
    putText: (key, text) => replace(key, (fresh) => writeFile(fresh, text)),
    async uploadFrom(key, file) {
      await replace(key, (fresh) => copyFile(file, fresh));
    },
    async copy(from, to) {
      const source = fileOf(from);
      await replace(to, (fresh) => copyFile(source, fresh));
    },
    async remove(keys) {
      // A link itself may be removed: that never touches what it points to. Behind a linked folder nothing is ours to remove.
      await Promise.all(
        keys.map((key) => {
          const file = inside(key);
          return linkIn(dirname(file)) ? undefined : rm(file, { force: true });
        }),
      );
    },
  };
}
