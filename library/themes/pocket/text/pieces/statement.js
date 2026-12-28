// The main thought, a row at a time, its accent set apart. A full screen.
// Props: images (one), text (three to seven words), accent (a word or two of it). times: when the thought starts.
import {make, part, soft} from '../../kit.js';

export const meta = {duration: 3.4, live: true, says: true};
export const defaults = {images: [], text: 'Start before you are ready', accent: 'ready'};

export const mount = make({defaults, beats: [.25], draw: {glass(k, p, t) {
  const z = 40, deep = k.deep(p.text, z, 248, 4), h = deep + 90, y = 480 - h; return k.behind(k.photo(0, 0, 0, 360, 640, 1.08 - .08 * soft(part(t, 0, 3.4)))) + k.in(t, 0, k.pane(16, y, 292, h, 28)) + k.phrase(t, p.text, {accent: p.accent, x: 48, y: y + 54, size: z, room: 248, key: (x, v, s, size, w, q) => k.T(x, v, s, size, k.K) + k.hi(x, v, w, size, q)});
}, lock(k, p, t) {
  const z = 42, deep = k.deep(p.text, z, 268, 4); return k.full(0, t) + k.phrase(t, p.text, {accent: p.accent, x: 162, a: 'middle', y: 148, size: z, room: 268, key: (x, v, s, size, w, q) => k.R(x - 8, v - size * .86, (w + 16) * q, size * 1.18, '#FFFFFF', 12) + k.T(x, v, s, size, q > .5 ? k.G : k.K)}) + k.in(t, .8, k.clip(16, 184 + deep, 292, 700, k.photo(0, 16, 184 + deep, 292, 470 - deep), 28), 1);
}, settings(k, p, t) {
  const z = 33, w = k.wrap(p.text, z, 226, 4), h = w.rows.length * w.size * 1.12 + 34; return k.R(0, 0, 360, 640, k.W) + k.in(t, 0, k.bubble(38, 104, 264, h, true)) + k.phrase(t, p.text, {accent: p.accent, x: 56, y: 104 + 17 + w.size * .86, size: z, room: 226, lead: 1.12, word: (x, y, s, size) => k.T(x, y, s, size, k.on(k.Q)), key: (x, y, s, size, l, q) => k.T(x, y, s, size, k.on(k.Q)) + k.R(x, y + size * .14, l * q, 3, k.on(k.Q), 2)}) + k.in(t, 1, k.clip(20, 124 + h, 240, 268, k.photo(0, 20, 124 + h, 240, 268, 1.06), 22), 1) + k.tabs(t);
}}});
