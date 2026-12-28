// The main thought, a row at a time, its accent set apart. A full screen.
// Props: images (one), text (three to seven words), accent (a word or two of it). times: when the thought starts.
import {make} from '../../kit.js';

export const meta = {duration: 3.4, live: true, says: true};
export const defaults = {images: [], text: 'Start before you are ready', accent: 'ready'};

export const mount = make({defaults, beats: [.25], draw: {chapter(k, p, t) {
  const deep = k.deep(p.text.toUpperCase(), 40, 292, 4, 1.16), end = 146 + deep; return k.ground(t) + k.in(t, .2, k.held(42, end + 30, 276, 564 - end - 20, k.photo(0, 32, end + 20, 296, 584 - end - 20, 1.05), {i: 1, big: true})) + k.phrase(t, p.text, {accent: p.accent, x: 180, y: 138, size: 40, room: 292, lead: 1.16, a: 'middle', up: s => s.toUpperCase(), key: (x, y, s, z, w, q) => k.T(x, y, s, z, k.second)});
}, file(k, p, t) {
  const deep = k.deep(p.text, 40, 276, 4, 1.12), end = 142 + deep; return k.ground(t) + k.in(t, .2, k.held(56, end + 34, 248, 548 - end - 20, k.photo(0, 48, end + 26, 264, 560 - end - 16, 1.05), {i: 1, big: true})) + k.phrase(t, p.text, {accent: p.accent, x: 40, y: 134, size: 40, room: 276, lead: 1.12, step: .18, key: (x, y, s, z, w, q) => k.T(x, y, s, z, k.Q) + k.R(x, y + 6, w * q, 1.6, k.Q) + k.R(x, y + 10, w * q, 1.6, k.Q)});
}, map(k, p, t) {
  const deep = k.deep(p.text, 38, 264, 4, 1.1), h = deep + 84; return k.ground(t) + k.in(t, .4, k.held(50, 104 + h + 18, 260, 446 - h, k.photo(0, 42, 96 + h + 18, 276, 462 - h, 1.05), {i: 1, big: true})) + k.in(t, 0, k.cartouche(26, 94, 308, h)) + k.phrase(t, p.text, {accent: p.accent, x: 180, y: 146, size: 38, room: 264, lead: 1.1, a: 'middle', key: (x, y, s, z, w, q) => k.T(x, y, s, z, k.Q)});
}}});
