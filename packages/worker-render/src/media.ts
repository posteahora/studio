import { execFile } from 'node:child_process';
import { readFile } from 'node:fs/promises';
import { basename, extname } from 'node:path';

/** As in pipeline/inputs.mjs (a test keeps the two the same): videos, sounds and pictures, never a playlist or a manifest that points at other files. */
export const MEDIA_FORMATS = ['mov', 'matroska', 'webm', 'avi', 'mpegts', 'mpeg', 'flv', 'mp3', 'wav', 'w64', 'aac', 'ogg', 'flac', 'aiff', 'caf', 'image2', 'png_pipe', 'apng', 'bmp_pipe', 'jpeg_pipe', 'webp_pipe', 'gif'];
const MEDIA = /^\.(mp4|mov|m4v|webm|mkv|avi|mp3|wav|m4a|aac|ogg|flac|aiff?|jpe?g|png|webp|gif)$/i;

const isJson = async (file: string) => {
  try {
    JSON.parse(await readFile(file, 'utf8'));
    return true;
  } catch {
    return false;
  }
};

/** A file the user can put right: its message is shown to them as it is. */
export class NotMediaError extends Error {}

/**
 * Refuses a file named as media that is really something else, before any step of a job opens it. A user's file is
 * only known by its name until now. One that is damaged passes: the step that needs it says so.
 */
export async function assertMedia(file: string, label = basename(file)): Promise<void> {
  const json = /^\.json$/i.test(extname(file));
  if (!json && !MEDIA.test(extname(file))) return;
  if (json && (await isJson(file))) return;
  const stderr = await new Promise<string>((resolve, reject) => {
    execFile('ffprobe', ['-v', 'error', '-format_whitelist', MEDIA_FORMATS.join(','), '-i', file], { timeout: 60_000, maxBuffer: 1 << 26 }, (error, _out, said) => {
      // A number is ffprobe's own exit code; anything else means that it never gave an answer.
      if (error && typeof error.code !== 'number') reject(new Error(`ffprobe could not look at ${label}: ${error.message}`));
      else resolve(said);
    });
  });
  if (/not on whitelist/i.test(stderr)) throw new NotMediaError(`${label} is not ${json ? 'JSON' : 'a video, sound or picture file'}, whatever its name says. Delete it from the project, or upload it again as MP4, MOV, MP3, WAV, JPG or PNG.`);
}
