import { createHash } from 'node:crypto';
import { constants } from 'node:fs';
import { open, type FileHandle } from 'node:fs/promises';
import { isAbsolute } from 'node:path';
import { Readable } from 'node:stream';
import { Type } from 'typebox';
import { TYPES, extensionOf } from './media.tools';
import { defineTool, ToolError, unwrap } from './tool';

/** As much as the local studio's own upload route takes. */
const MAX_BYTES = 4 * 1024 ** 3;

/** An address on this computer's own disk. On Windows two slashes at the start name another computer, which opening it would call. */
export const isOnDisk = (file: string, platform: NodeJS.Platform = process.platform) =>
  !file.includes('\0') && (platform === 'win32' ? /^[A-Za-z]:[\\/]/.test(file) : /^\/(?!\/)/.test(file));

/** Files are read one after another: each may be large, and a caller can ask for many at once. */
let line: Promise<unknown> = Promise.resolve();
const inLine = <T>(work: () => Promise<T>): Promise<T> => {
  const mine = line.then(work);
  line = mine.catch(() => undefined);
  return mine;
};

/** The size of an open file whose contents have this SHA-256; null when it is not a plain file of a size that can be stored, or is another one. */
async function sizeIfSame(handle: FileHandle, sha256: string) {
  const stat = await handle.stat();
  if (!stat.isFile() || stat.size === 0 || stat.size > MAX_BYTES) return null;
  const hash = createHash('sha256');
  for await (const chunk of handle.createReadStream({ autoClose: false, start: 0, end: stat.size - 1 })) hash.update(chunk as Buffer);
  return hash.digest('hex') === sha256.toLowerCase() ? stat.size : null;
}

/**
 * For an agent whose shell may not reach the studio's address (Codex's sandbox). This process can read more of the disk
 * than the agent's sandbox may, so the agent gives the SHA-256 of what is in the file, which it gets by
 * reading the file itself. Checked and stored from the same open file, so nothing put in its place meanwhile is read.
 */
export const addFile = defineTool({
  name: 'contentskills_add_file',
  title: 'Add a file from this computer',
  description:
    'Copies a picture, clip or recording from this computer into a project, by its address on the disk. The original stays as it is. ' +
    'It takes the place of contentskills_create_upload_url and contentskills_complete_upload when your shell may not reach the studio’s address: no need to ask the user for network access. ' +
    'Get "sha256" with your shell first: shasum -a 256 "<file>" (macOS), sha256sum "<file>" (Linux) or certutil -hashfile "<file>" SHA256 (Windows).',
  input: Type.Object(
    {
      name: Type.String({ description: 'Project name.' }),
      file: Type.String({ maxLength: 4096, description: 'The full address of the file, for example "/Users/ana/Downloads/take.mp4".' }),
      sha256: Type.String({ pattern: '^[0-9a-fA-F]{64}$', description: 'The SHA-256 of the file.' }),
      path: Type.String({ description: 'Where it goes in the project: "assets/<file>" for pictures and clips, "raw/<file>" for a raw take to cut, "voice/<file>" for a recorded voiceover.' }),
    },
    { additionalProperties: false },
  ),
  readOnly: false,
  run: async ({ name, file, sha256, path }, { api, fetch, thisComputer }) => {
    if (!thisComputer) throw new ToolError('This works only when the studio runs on the user’s own computer. Use contentskills_create_upload_url.');
    const contentType = TYPES[extensionOf(path)];
    if (!contentType) throw new ToolError('"path" must end in .mp4, .mov, .webm, .jpg, .jpeg, .png, .webp, .mp3, .wav or .m4a.');
    // The same words for every reason, so that they do not tell which files exist.
    const refused = new ToolError(`"${file}" could not be read, is empty, is larger than 4 GB (the most one file may be), or does not have that SHA-256. Give its full address, and take the SHA-256 again.`);
    if (!isAbsolute(file) || file.includes('\0')) throw refused;
    // Never waits, should it be a pipe.
    const handle = await open(file, constants.O_RDONLY | (constants.O_NONBLOCK ?? 0)).catch(() => null);
    if (!handle) throw refused;
    try {
      const bytes = await sizeIfSame(handle, sha256);
      if (bytes === null) throw refused;
      const { file: created, upload } = unwrap(await api.files.createUpload({ params: { name }, body: { path, contentType } }));
      const body = Readable.toWeb(handle.createReadStream({ autoClose: false, start: 0, end: bytes - 1 })) as ReadableStream;
      const stored = await fetch(upload.url, { method: 'PUT', headers: upload.headers, body, duplex: 'half' } as RequestInit);
      if (!stored.ok) throw new ToolError(`The file could not be saved (${stored.status}).`);
      const saved = unwrap(await api.files.completeUpload({ params: { name, id: created.id } }));
      return { path: saved.path, bytes: saved.bytes, status: saved.status, use: `projects/${name}/${saved.path}` };
    } finally {
      await handle.close();
    }
  },
});
