// The main thought, a row at a time, its accent set apart. A full screen.
// Props: images (one), text (three to seven words), accent (a word or two of it). times: when the thought starts.
import {glide, make, part} from '../../kit.js';

export const meta = {duration: 3.4, live: true, says: true};
export const defaults = {images: [], text: 'Start before you are ready', accent: 'ready'};

export const mount = make({defaults, beats: [.25], draw: {knitted(k, p, t) {
  const z = 58, deep = k.deep(p.text, z, 276, 4), h = deep + 78; return k.jumper() + k.in(t, 0, k.patch(20, 88, 320, h)) + k.phrase(t, p.text, {accent: p.accent, x: 180, a: 'middle', y: 88 + 52, size: z, room: 276, key: (x, v, s, size, w, q) => k.T(x, v, s, size, k.Q) + k.hi(x, v, w, size, q)}) + k.in(t, .8, k.R(20, 102 + h, 320, 504 - h, k.G, 8) + k.clip(27, 109 + h, 306, 490 - h, k.photo(0, 27, 109 + h, 306, 490 - h, 1.06), 4) + k.thread(23, 105 + h, 314, 498 - h), 1);
}, evening(k, p, t) {
  const z = 52, deep = k.deep(p.text, z, 300, 4), y = 180 + deep; return k.tree() + k.garland(t, 52, {q: glide(part(t, 0, .9))}) + k.phrase(t, p.text, {accent: p.accent, x: 180, a: 'middle', y: 144, size: z, room: 300, key: (x, v, s, size, w, q) => k.T(x, v, s, size, k.Q) + k.hi(x, v, w, size, q)}) + k.in(t, .8, k.gold(28, y, 304, 600 - y, k.photo(0, 28, y, 304, 600 - y, 1.06), 60), 1);
}, paper(k, p, t) {
  const z = 43, deep = k.deep(p.text, z, 300, 4), y = 176 + deep; return k.sky(t) + k.phrase(t, p.text, {accent: p.accent, x: 180, a: 'middle', y: 138, size: z, room: 300, lead: 1.08, key: (x, v, s, size, w, q) => k.hi(x, v, w, size, q) + k.T(x, v, s, size, k.Q)}) + k.in(t, .7, k.framed(28, y, 304, 560 - y, k.photo(0, 28, y, 304, 560 - y, 1.06), 20), 1) + k.hill(566, 8, k.snow, .6) + k.fir(34, 612, .95) + k.fir(328, 620, 1.1);
}}});
