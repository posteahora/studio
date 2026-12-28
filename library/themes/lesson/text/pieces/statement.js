// The main thought, a row at a time, its accent set apart. A full screen.
// Props: images (one), text (three to seven words), accent (a word or two of it). times: when the thought starts.
import {make} from '../../kit.js';

export const meta = {duration: 3.4, live: true, says: true};
export const defaults = {images: [], text: 'Start before you are ready', accent: 'ready'};

export const mount = make({defaults, beats: [.25], draw: {slate(k, p, t) {
  const deep = k.deep(p.text, 52, 296, 4), end = 168 + deep; return k.ground(t) + k.phrase(t, p.text, {accent: p.accent, x: 180, y: 148, size: 52, room: 296, a: 'middle', key: (x, y, s, z, w, q) => k.T(x, y, s, z, k.Q) + k.hi(x, y, w, z, q)}) + k.in(t, .5, k.held(46, end + 22, 268, 548 - end, k.photo(0, 38, end + 14, 284, 564 - end, 1.05), {i: 1, big: true}));
}, marker(k, p, t) {
  const deep = k.deep(p.text, 48, 300, 4), end = 162 + deep; return k.ground(t) + k.phrase(t, p.text, {accent: p.accent, x: 30, y: 142, size: 48, room: 300, key: (x, y, s, z, w, q) => k.smear(x - 4, y - z * .78, w + 8, z * 1.02, q) + k.T(x, y, s, z, k.K)}) + k.in(t, .5, k.held(44, end + 20, 272, 552 - end, k.photo(0, 36, end + 12, 288, 568 - end, 1.05), {i: 1, big: true}));
}, blueprint(k, p, t) {
  const deep = k.deep(p.text, 45, 300, 4), end = 166 + deep; return k.ground(t) + k.phrase(t, p.text, {accent: p.accent, x: 30, y: 140, size: 45, room: 300, key: (x, y, s, z, w, q) => k.T(x, y, s, z, k.Q) + k.measure(x, y + 12, w, '', q)}) + k.in(t, .5, k.held(34, end + 20, 292, 542 - end, k.photo(0, 28, end + 14, 304, 554 - end, 1.05), {i: 1, big: true}));
}}});
