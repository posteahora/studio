// What comes from outside the pipeline (a storyboard, a template's spec, a recording) and goes into an FFmpeg command:
// a number is a number, and a video, sound or picture is a file of its own.
import {spawnSync} from 'node:child_process';
import {existsSync, readFileSync} from 'node:fs';
import {basename, extname} from 'node:path';

/** `value` as a number from `min` to `max` (`fallback` when it is left out). Anything else is an error that names the field. */
export function numberOf(value, name, {min = -10000, max = 10000, fallback} = {}) {
  if (value === undefined || value === null) { if (fallback !== undefined) return fallback; throw Error(`"${name}" is missing: a number from ${min} to ${max}.`); }
  if (typeof value !== 'number' || !(value >= min && value <= max)) throw Error(`"${name}" is a number from ${min} to ${max}, got ${JSON.stringify(value)?.slice(0, 60)}.`);
  return value;
}

/** The formats a recording, a sound or a picture may be in, by FFmpeg's names. Playlists and manifests, which only point at other files, are not among them. */
export const MEDIA_FORMATS = ['mov', 'matroska', 'webm', 'avi', 'mpegts', 'mpeg', 'flv', 'mp3', 'wav', 'w64', 'aac', 'ogg', 'flac', 'aiff', 'caf', 'image2', 'png_pipe', 'apng', 'bmp_pipe', 'jpeg_pipe', 'webp_pipe', 'gif'];
const MEDIA = /^\.(mp4|mov|m4v|webm|mkv|avi|mp3|wav|m4a|aac|ogg|flac|aiff?|jpe?g|png|webp|gif)$/i;
const JSON_FILE = /^\.json$/i;
/** Whether checkMedia has something to say about a file of this name: media, or a .json that may hold anything. */
export const isChecked = file => MEDIA.test(extname(file)) || JSON_FILE.test(extname(file));
const isJson = file => { try { JSON.parse(readFileSync(file, 'utf8')); return true; } catch { return false; } };

/** Stops at the first file that is not in one of MEDIA_FORMATS, whatever its name says. A file that is missing or damaged is left for the step that reads it to report. */
export function checkMedia(...files) {
  for (const file of files) {
    if (!existsSync(file) || (JSON_FILE.test(extname(file)) && isJson(file))) continue;
    const r = spawnSync('ffprobe', ['-v', 'error', '-format_whitelist', MEDIA_FORMATS.join(','), '-i', file], {encoding: 'utf8', maxBuffer: 1 << 26});
    if (r.error) throw Error(`Could not look at ${basename(file)}: ${r.error.code === 'ENOENT' ? 'FFmpeg (ffprobe) is not installed. Run:  npm run setup' : r.error.message}`);
    if (/not on whitelist/i.test(r.stderr)) throw Error(`${basename(file)} is not ${JSON_FILE.test(extname(file)) ? 'JSON' : 'a video, sound or picture file'}, whatever its name says. Export it again as MP4, MOV, MP3, WAV, JPG or PNG.`);
  }
}
