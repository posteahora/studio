// One giant figure hangs from the line and counts up; a tick for each of them runs under it (up to twenty). A full screen.
// Props: value (a whole number of one to three digits), say (what it is, three to six words). times: when the number is said.
import {HAIR, piece} from '../../draw.js';

export const meta = {duration: 4.2, live: true, opens: true, says: true};
export const defaults = {value: 12, say: 'more square metres, no wall down', ground: 'main'};

export const mount = piece(defaults, {
  draw({paper, line, ups, clip, T, R, K, range, come, ease, mix, clamp}, {value, say}, t) {
    const n = Math.round(clamp(Math.abs(value), 0, 9999)), now = Math.round(mix(Math.min(1, n), n, ease(t, .9, 1.5))), step = 312 / Math.max(1, n - 1);
    return paper() + ups(24, 220, say, K, t, .35, 'start', {fit: 320}) + line(232, ease(t, .1, .7), K) + clip(0, 234, 360, 215, T(12, 432 - 215 * (1 - come(t, .55, .8)), String(now), 250, K, {w: 200, ls: -.05, fit: 332}))
      + (n > 1 && n <= 20 && t > .9 ? range(now).map(i => R(24 + i * Math.min(28.2, step), 470, HAIR, 18, K)).join('') : '');
  },
  beats: [.55],
}, {ground: 'main'});
