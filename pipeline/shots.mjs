// The shot itself, for the pieces that show it: a moment (library/_shared/common/moments) puts the user's own video inside a
// drawn scene, so while it plays the page needs each frame as a picture, after the zooms, the look and the layout, and for some
// pieces the person cut out of it. pipeline/composite.py makes them, before the graphics are drawn (pipeline/combine.mjs);
// they are kept in projects/<project>/.cache/shots/ under a key of everything they are made from: scratch, never a file of the project.
import {existsSync, readFileSync} from 'node:fs';
import {join} from 'node:path';
import {COMMON, themePath} from '../library/_shared/themes.js';
import {root} from './check.mjs';
import {themeFile} from './tools.mjs';
import {DEFAULT_THEME, isMoment} from './timeline.js';

/**
 * What a moment's file says of itself: does it need the person cut out, and at which of its own seconds the picture stops.
 * `freeze: 1.2` is one stop, in seconds of a piece 4 long; `freeze: [0.6, 1.5]` are several, in plain seconds, each on its word of
 * props.times; `stills: [0, 0.4]` are more frames it shows, which follow no word.
 */
function needsOf(theme, piece) {
  const at = folder => join(root, 'library', folder, `${piece.replace('/', '/pieces/')}.js`), own = themeFile(at(themePath(theme))), source = readFileSync(existsSync(own) ? own : at(COMMON), 'utf8');
  const meta = /export\s+const\s+meta\s*=\s*\{([^}]*)\}/.exec(source)?.[1] ?? '';
  const seconds = name => new RegExp(`\\b${name}:\\s*\\[([\\d.,\\s]*)\\]`).exec(meta)?.[1].split(',').map(v => v.trim()).filter(Boolean).map(Number).filter(Number.isFinite) ?? null;
  return {person: /\bperson:\s*true\b/.test(meta), freeze: seconds('freeze') ?? (Number(/\bfreeze:\s*([\d.]+)/.exec(meta)?.[1]) || null), stills: seconds('stills') ?? []};
}

/**
 * Which frames of the video a moment shows, and which pictures each needs.
 * @returns null when the storyboard has none, else {needs(frame) -> [{frame, person}]}: the pictures wanted to draw one frame
 */
export function shotPlan(timeline, storyboard) {
  const {fps} = timeline.format, last = Math.floor(timeline.duration * fps) - 1;
  const moments = timeline.overlays.filter(isMoment).map(o => {
    const {person, freeze, stills} = needsOf(o.theme ?? storyboard.theme ?? DEFAULT_THEME, o.piece), times = Array.isArray(o.props?.times) ? o.props.times : [];
    // the seconds of the frames that are held, worked out as in library/_shared/common/moments/pieces/_kit.js and library/themes/nordic/draw.js
    const stops = Array.isArray(freeze) ? freeze : freeze === null ? [] : [freeze * Math.min(1, o.life / 4)], seconds = [...stops.map((s, i) => Number.isFinite(times[i]) ? times[i] : s), ...stills];
    return {start: o.start, end: o.end, person, held: [...new Set(seconds.map(s => Math.max(0, Math.min(last, Math.round((o.start + s) * fps)))))]};
  });
  if (!moments.length) return null;
  return {needs(frame) {
    const m = moments.find(o => frame / fps >= o.start && frame / fps < o.end);
    return m ? [frame, ...m.held.filter(f => f !== frame)].map(f => ({frame: f, person: m.person})) : [];
  }};
}
