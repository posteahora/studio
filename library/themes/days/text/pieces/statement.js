// The main thought, a row at a time, its accent set apart. A full screen.
// Props: images (one), text (three to seven words), accent (a word or two of it). times: when the thought starts.
import {make, part, soft} from '../../kit.js';

export const meta = {duration: 3.4, live: true, says: true};
export const defaults = {images: [], text: 'Start before you are ready', accent: 'ready'};

export const mount = make({defaults, beats: [.25], draw: {prints(k, p, t) {
  const deep = k.deep(p.text, 58, 292, 4, .9), end = 146 + deep; return k.ground(t) + k.in(t, .1, k.instant(62, end + 34, 236, 552 - end, k.photo(0, 60, end + 30, 240, 520 - end, 1.05), {i: 0, turn: 3, big: true})) + k.phrase(t, p.text, {accent: p.accent, x: 180, y: 140, size: 58, room: 292, lead: .9, a: 'middle', key: (x, y, s, z, w, q) => k.T(x, y, s, z, k.Q) + k.scrawl([[x, y + 9], [x + w * .5, y + 5], [x + w, y + 9]], k.Q, 3, q)});
}, film(k, p, t) {
  const deep = k.deep(p.text, 50, 304, 4), end = 140 + deep; return k.ground(t) + k.phrase(t, p.text, {accent: p.accent, x: 28, y: 132, size: 50, room: 304, key: (x, y, s, z, w, q) => k.T(x, y, s, z, k.Q)}) + k.g({x: -34 * soft(part(t, 0, 4))}, k.strip(end + 26, Math.min(280, 540 - end), 1, 40)) + k.g({x: 34 * soft(part(t, 0, 4)) - 34}, k.strip(end + 26 + Math.min(280, 540 - end) + 10, 300, 3, 60));
}, sunlit(k, p, t) {
  const deep = k.deep(p.text, 54, 300, 4), end = 144 + deep; return k.ground(t) + k.in(t, .2, k.held(48, end + 26, 264, 620 - end, k.photo(0, 38, end + 20, 284, 640 - end, 1.05), {i: 0, big: true})) + k.phrase(t, p.text, {accent: p.accent, x: 180, y: 138, size: 54, room: 300, a: 'middle', key: (x, y, s, z, w, q) => k.T(x, y, s, z, k.Q)});
}}});
