// The main thought, a row at a time, its accent set apart. A full screen.
// Props: images (one), text (three to seven words), accent (a word or two of it). times: when the thought starts.
import {make, part, soft} from '../../kit.js';

export const meta = {duration: 3.4, live: true, says: true};
export const defaults = {images: [], text: 'Start before you are ready', accent: 'ready'};

export const mount = make({defaults, beats: [.25], draw: {panel(k, p, t) {
  const z = 42, deep = k.deep(p.text, z, 276, 4), h = deep + 92; return k.ground(t) + k.card(20, 92, 320, h) + k.phrase(t, p.text, {accent: p.accent, x: 42, y: 92 + 54, size: z, room: 276, key: (x, y, s, size, w, q) => k.T(x, y, s, size, k.Q)}) + k.in(t, .9, k.card(20, 104 + h, 320, 560 - h) + k.clip(20, 104 + h, 320, 560 - h, k.photo(0, 20, 104 + h, 320, 560 - h, 1.08 - .08 * soft(part(t, .9, 3))), 16), 1);
}, nightlight(k, p, t) {
  const z = 45, deep = k.deep(p.text, z, 304, 4), y = Math.max(300, 160 + deep + 48); return k.cabin() + k.phrase(t, p.text, {accent: p.accent, x: 180, a: 'middle', y: 150, size: z, key: (x, y, s, size, w, q) => k.T(x, y, s, size, k.K) + k.beam(x, y + size * .26, w, q)}) + k.lit(t, .4, 0, y, 640 - y);
}, showroom(k, p, t) {
  const deep = k.deep(p.text, 40, 300, 4); return k.photo(0, 0, 0, 360, 640, 1.08 - .08 * soft(part(t, 0, 3.4))) + k.veil(deep + 290) + k.phrase(t, p.text, {accent: p.accent, x: 180, a: 'middle', y: 146, size: 40, room: 300, key: (x, y, s, size) => k.T(x, y, s, size, k.Q)});
}}});
