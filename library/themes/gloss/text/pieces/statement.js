// The main thought, a row at a time, its accent set apart. A full screen.
// Props: images (one), text (three to seven words), accent (a word or two of it). times: when the thought starts.
import {glide, make, part, soft} from '../../kit.js';

export const meta = {duration: 3.4, live: true, says: true};
export const defaults = {images: [], text: 'Start before you are ready', accent: 'ready'};

export const mount = make({defaults, beats: [.25], draw: {atelier(k, p, t) {
  const deep = k.deep(p.text, 56, 266, 4), end = 170 + deep; return k.ground(t) + k.phrase(t, p.text, {accent: p.accent, x: 30, y: 150, size: 56, room: 266, key: (x, y, s, z) => k.T(x, y, s, z, k.second)}) + k.R(30, end, 70 * glide(part(t, .8, .6)), 1.6, k.second) + k.in(t, .4, k.held(30, end + 24, 290, 546 - end, k.photo(0, 22, end + 16, 306, 562 - end, 1.05), {big: true}));
}, issue(k, p, t) {
  const w = k.wrap(p.text.toUpperCase(), 84, 274, 4), keys = p.accent.toUpperCase(), z = w.size, end = 100 + w.rows.length * z * .92; return k.R(0, 0, 360, 640, k.G) + k.in(t, .1, k.photo(0, 0, end, 360, 640 - end, 1.06)) + k.R(0, 0, 360, end + 14, k.G) + w.rows.map((r, i) => { const on = r.includes(keys), y = 92 + (i + 1) * z * .92, l = k.wideOf(r, z); return k.in(t, .2 + i * .22, (on ? k.strip(14, y - z * .82, (l + 16) * glide(part(t, .9, .4)), z * .92) : '') + k.T(22, y, r, z, on && t > 1.05 ? k.W : k.K, {fit: 274}), i); }).join('') + k.in(t, 1.1, k.barcode(228, 560), 5);
}, vitrine(k, p, t) {
  const deep = k.deep(p.text, 44, 268, 4), h = deep + 92; return k.photo(0, 0, 0, 360, 640, 1.1 - .1 * soft(part(t, 0, 3.4))) + k.R(0, 0, 360, 640, k.G, 0, .16) + k.in(t, 0, k.frost(18, 474 - h, 286, h, 28, k.photo(0, 0, 0, 360, 640, 1.1 - .1 * soft(part(t, 0, 3.4))), {tint: k.G, o: .5})) + k.phrase(t, p.text, {accent: p.accent, x: 162, y: 474 - h + 60, size: 44, room: 268, a: 'middle', key: (x, y, s, z) => k.T(x, y, s, z, k.Q)});
}}});
