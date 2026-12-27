import { isPublicUrl } from '@contentskills/shared';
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

/** Where PosteAhora takes a file: its own API. Nothing is ever sent anywhere else, not even to a storage provider it uses: others rent space there too. */
export function isPosteAhoraUpload(raw: string): boolean {
  let url: URL;
  try {
    url = new URL(raw);
  } catch {
    return false;
  }
  if (url.protocol !== 'https:' || url.username || url.password || url.port) return false;
  return url.hostname === 'api.posteahora.com';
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

async function readWhole(response: Response): Promise<Uint8Array<ArrayBuffer>> {
  const chunks: Uint8Array[] = [];
  let size = 0;
  for await (const chunk of response.body ?? []) {
    size += chunk.byteLength;
    if (size > MAX_BYTES) throw new ToolError('The file is larger than 512 MB.');
    chunks.push(chunk);
  }
  const whole = new Uint8Array(size);
  let at = 0;
  for (const chunk of chunks) {
    whole.set(chunk, at);
    at += chunk.byteLength;
  }
  return whole;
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
      const bytes = await readWhole(response);
      if (!bytes.byteLength) throw new ToolError('The link gave an empty file.');

      const { file, upload } = unwrap(await context.api.files.createUpload({ params: { name }, body: { path, contentType } }));
      const stored = await context.fetch(upload.url, { method: 'PUT', headers: upload.headers, body: bytes });
      if (!stored.ok) throw new ToolError(`The file could not be saved (${stored.status}).`);
      const saved = unwrap(await context.api.files.completeUpload({ params: { name, id: file.id } }));
      return { path: saved.path, bytes: saved.bytes, src: `/projects/${name}/${saved.path}`, next: 'Look at it before using it: open its link from contentskills_list_files.' };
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
      uploadUrl: Type.String({ description: 'uploadUrl from PosteAhora’s create_upload_url, on api.posteahora.com (not directUploadUrl).' }),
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

    if ((file.bytes ?? 0) > MAX_BYTES) throw new ToolError(`"${path}" is larger than 512 MB, the most that can be sent from here. The user can download it in the studio and upload it in PosteAhora.`);

    const read = await fetch(file.url);
    if (!read.ok) throw new ToolError(`"${path}" could not be read (${read.status}).`);
    const bytes = new Uint8Array(await read.arrayBuffer());
    const sent = await fetch(uploadUrl, { method: 'PUT', headers: { 'content-type': TYPES[extensionOf(path)] ?? 'application/octet-stream' }, body: bytes, redirect: 'error' });
    if (!sent.ok) {
      const why = (await sent.text().catch(() => '')).slice(0, 300);
      throw new ToolError(`PosteAhora answered ${sent.status}${why ? `: ${why}` : ''}. The file is ${bytes.byteLength} bytes. Call create_upload_url again with exactly that size and retry once.`);
    }
    return { path, bytes: bytes.byteLength, uploaded: true, next: 'Put the publicUrl from create_upload_url into mediaUrls of schedule_post or create_post on the PosteAhora connector.' };
  },
});

export const mediaTools = [makeImportMedia(), sendToPosteAhora];
