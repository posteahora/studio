// The main thought, a row at a time, its accent set apart. A full screen.
// Props: images (one), text (three to seven words), accent (a word or two of it). times: when the thought starts.
import {make} from '../../kit.js';

export const meta = {duration: 3.4, live: true, says: true};
export const defaults = {images: [], text: 'Start before you are ready', accent: 'ready'};

export const mount = make({defaults, beats: [.25], draw: {parchment(k, p, t) {
  const z = 44, deep = k.deep(p.text, z, 280, 4), y = 164 + deep; return k.sheet() + k.phrase(t, p.text, {accent: p.accent, x: 180, a: 'middle', y: 146, size: z, room: 280, key: (x, v, s, size, w, q) => k.T(x, v, s, size, k.Q) + k.hi(x, v, w, size, q)}) + k.in(t, .8, k.inOval(58, y + 30, 244, 590 - y, k.photo(0, 58, y + 30, 244, 590 - y, 1.06), 3.4) + k.star8(50, y + 30 + (590 - y) / 2, 13, k.ink) + k.star8(310, y + 30 + (590 - y) / 2, 13, k.ink), 1);
}, castle(k, p, t) {
  const z = 45, deep = k.deep(p.text, z, 296, 4), y = 178 + deep; return k.night() + k.phrase(t, p.text, {accent: p.accent, x: 180, a: 'middle', y: 146, size: z, room: 296, word: (x, v, s, size) => k.T(x, v, s, size, k.K), key: (x, v, s, size, w, q) => k.T(x, v, s, size, k.Q) + k.hi(x, v, w, size, q)}) + k.in(t, .8, k.gate(52, y, 256, k.photo(0, 52, y, 256, 640 - y, 1.06)), 1) + k.candle(26, y + 130, .95, t) + k.candle(334, y + 170, .95, t + 2);
}, gazette(k, p, t) {
  const z = 41, deep = k.deep(p.text, z, 304, 4), y = 184 + deep; return k.paper() + k.masthead(t) + k.phrase(t, p.text, {accent: p.accent, x: 180, a: 'middle', y: 152, size: z, room: 304, lead: 1.08, key: (x, v, s, size, w, q) => k.T(x, v, s, size, k.K) + k.hi(x, v, w, size, q)}) + k.in(t, .7, k.framed(24, y, 312, 570 - y, k.photo(0, 24, y, 312, 570 - y, 1.06)), 1) + k.columns(584);
}}});
