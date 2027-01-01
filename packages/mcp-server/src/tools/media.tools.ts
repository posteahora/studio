import { isPublicUrl } from '@contentskills/shared';
import { createHash } from 'node:crypto';
import { createReadStream, createWriteStream } from 'node:fs';
import { mkdtemp, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { pipeline } from 'node:stream/promises';
import { Type } from 'typebox';
import { defineTool, ToolError, unwrap, type ToolContext } from './tool';

/** The two ways a file crosses between this studio and the services the user connected: in from a link, out to PosteAhora. */

const MAX_BYTES = 512 * 1024 * 1024;
const MAX_REDIRECTS = 5;

export const TYPES: Record<string, string> = {
  mp4: 'video/mp4', mov: 'video/quicktime', webm: 'video/webm',
  jpg: 'image/jpeg', jpeg: 'image/jpeg', png: 'image/png', webp: 'image/webp',
  mp3: 'audio/mpeg', wav: 'audio/wav', m4a: 'audio/mp4',
};

export const extensionOf = (path: string) => /\.([a-z0-9]+)$/i.exec(path)?.[1]?.toLowerCase() ?? '';

/**
 * The SHA-256 of the host of PosteAhora's storage, as `directUploadUrl` names it. Anyone can have a host that ends the
 * same way, so it is compared whole; kept as a hash because the host carries an account's id.
 */
const STORAGE_HOST_SHA256 = '97688719297eb9040cdd48a790a2655035113d747eec1298135510810c404dd7';

/** Where PosteAhora takes a file: its own API, or its storage for a very large one. Nothing is ever sent anywhere else. */
export function isPosteAhoraUpload(raw: string, storageHostSha256 = STORAGE_HOST_SHA256): boolean {
  let url: URL;
  try {
    url = new URL(raw);
  } catch {
    return false;
  }
  if (url.protocol !== 'https:' || url.username || url.password || url.port) return false;
  return url.hostname === 'api.posteahora.com' || createHash('sha256').update(url.hostname).digest('hex') === storageHostSha256;
}

/** Opens a public address, checking every step of the way: a public link must not lead to a private one. */
async function openPublic(address: string, context: ToolContext, allowed: (url: string) => Promise<boolean>): Promise<Response> {
  let url = address;
  for (let hop = 0; hop <= MAX_REDIRECTS; hop++) {
    if (!url.startsWith('https://') || !(await allowed(url))) throw new ToolError('Only a public https link can be brought in.');
    const response = await context.fetch(url, { redirect: 'manual' });
    const next = response.status >= 300 && response.status < 400 ? response.headers.get('location') : null;
    if (!next) return response;
    url = new URL(next, url).href;
  }
  throw new ToolError('The link redirects too many times.');
}

/**
 * Keeps a download in a file of its own while `use` works with it, so a long video is never whole in memory: how long
 * it is may not be known until it has all arrived.
 */
async function withDownload<T>(response: Response, use: (file: { path: string; size: number }) => Promise<T>): Promise<T> {
  const folder = await mkdtemp(join(tmpdir(), 'import-'));
  try {
    const path = join(folder, 'file');
    let size = 0;
    const counted = async function* () {
      for await (const chunk of response.body ?? []) {
        size += chunk.byteLength;
        if (size > MAX_BYTES) throw new ToolError('The file is larger than 512 MB.');
        yield chunk;
      }
    };
    await pipeline(counted, createWriteStream(path));
    return await use({ path, size });
  } finally {
    await rm(folder, { recursive: true, force: true });
  }
}

export const makeImportMedia = (allowed: (url: string) => Promise<boolean> = isPublicUrl) =>
  defineTool({
    name: 'contentskills_import_media',
    title: 'Bring a file in from a link',
    description:
      'Copies one picture, clip or recording from a public https link into a project: what a connected service just made (Higgsfield footage, an ElevenLabs narration, a HeyGen avatar clip). ' +
      'The file is on the user’s computer afterwards and the link is no longer needed. Use it in a storyboard as "/projects/<project>/<path>".',
    input: Type.Object(
      {
        name: Type.String({ description: 'Project name.' }),
        url: Type.String({ description: 'The public https link to the file itself, not to a page that shows it.' }),
        path: Type.String({ description: 'Where it goes: "assets/<file>" for pictures and clips, "raw/<file>" for an avatar take, "voice/<file>" for a narration. Ends in .mp4, .mov, .webm, .jpg, .png, .webp, .mp3, .wav or .m4a.' }),
      },
      { additionalProperties: false },
    ),
    readOnly: false,
    run: async ({ name, url, path }, context) => {
      const contentType = TYPES[extensionOf(path)];
      if (!contentType) throw new ToolError('"path" must end in .mp4, .mov, .webm, .jpg, .jpeg, .png, .webp, .mp3, .wav or .m4a.');
      const response = await openPublic(url, context, allowed);
      if (!response.ok) throw new ToolError(`The link answered ${response.status}. Ask the service for a fresh link and try again.`);
      const served = response.headers.get('content-type') ?? '';
      if (/^text\/|json|xml/i.test(served)) throw new ToolError('The link leads to a page, not to a file. Ask the service for the link to the file itself.');
      return withDownload(response, async (download) => {
        if (!download.size) throw new ToolError('The link gave an empty file.');
        const { file, upload } = unwrap(await context.api.files.createUpload({ params: { name }, body: { path, contentType } }));
        // `redirect: 'error'`: to be able to follow one, fetch would keep a copy of everything it has sent.
        const stored = await context.fetch(upload.url, { method: 'PUT', headers: { ...upload.headers, 'content-length': String(download.size) }, body: ReadableStream.from(createReadStream(download.path)), duplex: 'half', redirect: 'error' } as RequestInit);
        if (!stored.ok) throw new ToolError(`The file could not be saved (${stored.status}).`);
        const saved = unwrap(await context.api.files.completeUpload({ params: { name, id: file.id } }));
        return { path: saved.path, bytes: saved.bytes, src: `/projects/${name}/${saved.path}`, next: 'Look at it before using it: open its link from contentskills_list_files.' };
      });
    },
  });

export const sendToPosteAhora = defineTool({
  name: 'contentskills_send_to_posteahora',
  title: 'Send a file to PosteAhora',
  description:
    'Sends one finished file from this computer to the upload address PosteAhora’s own create_upload_url returned, so it can be posted. Needed because PosteAhora cannot open links of this computer. ' +
    'First read the file’s exact "bytes" with contentskills_list_files (or contentskills_list_brand_files), call create_upload_url on the PosteAhora connector with that size, then call this at once (the address works for about five minutes). ' +
    'It only uploads: nothing is posted. The publicUrl from create_upload_url goes into mediaUrls afterwards. Use it only after the user has said yes to the post.',
  input: Type.Object(
    {
      uploadUrl: Type.String({ description: 'uploadUrl from PosteAhora’s create_upload_url (directUploadUrl for a file over 512 MB).' }),
      path: Type.String({ description: 'The file: "out/cut.mp4" of a project, or a brand workspace path such as "weeks/2026-11-30/01-mon-ig-carousel/slide-01.png".' }),
      project: Type.Optional(Type.String({ description: 'The project the file belongs to. Leave out for a file of the brand workspace.' })),
    },
    { additionalProperties: false },
  ),
  readOnly: false,
  run: async ({ uploadUrl, path, project }, { api, fetch }) => {
    if (!isPosteAhoraUpload(uploadUrl)) throw new ToolError('"uploadUrl" must be the address PosteAhora’s create_upload_url returned, on api.posteahora.com.');
    const files = project
      ? unwrap(await api.files.list({ params: { name: project }, query: { prefix: path } })).files
      : unwrap(await api.brand.listFiles({ query: { prefix: path } })).files;
    const file = files.find((entry) => entry.path === path);
    if (!file) throw new ToolError(`There is no "${path}" ${project ? `in the project "${project}"` : 'in the brand workspace'}.`);
    if (!file.url) throw new ToolError(`"${path}" has not finished arriving yet. Try again in a moment.`);

    // Passed on as it is read, never whole in memory. The size is said first: PosteAhora's storage takes nothing without it.
    const read = await fetch(file.url, { headers: { 'accept-encoding': 'identity' } });
    if (!read.ok || !read.body) throw new ToolError(`"${path}" could not be read (${read.status}).`);
    const size = Number(read.headers.get('content-length') ?? file.bytes);
    if (!size) {
      await read.body.cancel();
      throw new ToolError(`"${path}" is empty, or its size is not known. Look at it with contentskills_list_files.`);
    }
    const sent = await fetch(uploadUrl, { method: 'PUT', headers: { 'content-type': TYPES[extensionOf(path)] ?? 'application/octet-stream', 'content-length': String(size) }, body: read.body, duplex: 'half', redirect: 'error' } as RequestInit).catch(() => null);
    if (!sent) throw new ToolError(`"${path}" did not arrive at PosteAhora: the connection broke off. Call create_upload_url again with its exact size and retry once.`);
    if (!sent.ok) {
      const why = (await sent.text().catch(() => '')).slice(0, 300);
      throw new ToolError(`PosteAhora answered ${sent.status}${why ? `: ${why}` : ''}. The file is ${size} bytes. Call create_upload_url again with exactly that size and retry once.`);
    }
    return { path, bytes: size, uploaded: true, next: 'Put the publicUrl from create_upload_url into mediaUrls of schedule_post or create_post on the PosteAhora connector.' };
  },
});

export const mediaTools = [makeImportMedia(), sendToPosteAhora];
