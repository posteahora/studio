// The picture behind the captions: is it calm enough for plain letters, or does the caption need a box or an outline?
// Measured by pipeline/footage.mjs, kept in faces.json as "captionBand", read by check.mjs (and its port in packages/engine).
import {spawnSync} from 'node:child_process';

const COLS = 32, ROWS = 10;       // the band as a small grey picture: a cell is about 23 px, near the thickness of a letter
const BUSY = 14;
/** One small grey picture: its mean relative luminance, and how much neighbouring cells differ on average (0..255). One edge between a plain top and a wall counts little; a pattern counts everywhere. */
export function reading(cells) {
  const mean = cells.reduce((n, g) => n + g, 0) / cells.length, v = mean / 255; let steps = 0, pairs = 0;
  for (let i = 0; i < cells.length; i++) {
    if ((i + 1) % COLS) { steps += Math.abs(cells[i] - cells[i + 1]); pairs++; }
    if (i + COLS < cells.length) { steps += Math.abs(cells[i] - cells[i + COLS]); pairs++; }
  }
  return {pattern: steps / pairs, luminance: v <= .04045 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4};
}
/** {light, busy, samples}: the share of the clip (two frames a second) too bright for white letters, and too busy for plain ones. */
export function captionBand(video) {
  const grey = spawnSync('ffmpeg', ['-v', 'error', '-i', video, '-vf', `fps=2,crop=730:230:120:1230,scale=${COLS}:${ROWS}:flags=area,format=gray`, '-f', 'rawvideo', '-'], {maxBuffer: 1 << 26}).stdout ?? Buffer.alloc(0);
  const size = COLS * ROWS, frames = Array.from({length: Math.floor(grey.length / size)}, (_, i) => reading([...grey.subarray(i * size, (i + 1) * size)]));
  const share = test => frames.length ? +(frames.filter(test).length / frames.length).toFixed(2) : 0;
  return {light: share(f => f.luminance > .3), busy: share(f => f.pattern > BUSY), samples: frames.length};
}
/** Plain letters will not do: the caption needs its own box or outline. */
export const needsBacking = band => (band?.light ?? 0) > .15 || (band?.busy ?? 0) > .3;
export const bandText = ({light = 0, busy = 0}) => [light > .15 && `bright for ${Math.round(light * 100)}% of the clip`, busy > .3 && `busy for ${Math.round(busy * 100)}% of ${light > .15 ? 'it' : 'the clip'}`].filter(Boolean).join(' and ');
