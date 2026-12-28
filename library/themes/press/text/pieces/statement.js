// The main thought, a row at a time, its accent set apart. A full screen.
// Props: images (one), text (three to seven words), accent (a word or two of it). times: when the thought starts.
import {make, part, soft} from '../../kit.js';

export const meta = {duration: 3.4, live: true, says: true};
export const defaults = {images: [], text: 'Start before you are ready', accent: 'ready'};

export const mount = make({defaults, beats: [.25], draw: {front(k, p, t) {
  const deep = k.deep(p.text, 52, 274, 4), end = 150 + deep; return k.ground(t) + k.phrase(t, p.text, {accent: p.accent, x: 22, y: 142, size: 52, room: 274, key: (x, y, s, z, w, q) => k.R(x - 2, y - z * .3, (w + 4) * q, z * .42, k.second) + k.T(x, y, s, z, k.K)}) + k.in(t, .3, k.R(16, end + 14, 292, 1, k.K) + k.plain(16, end + 28, 292, 496 - end, k.photo(0, 14, end + 20, 332, 512 - end, 1.05)) + k.columns(540, 8));
}, dots(k, p, t) {
  const deep = k.deep(p.text, 78, 268, 4), end = 170 + deep; return k.photo(0, 0, 0, 360, 640, 1.1 - .1 * soft(part(t, 0, 3))) + k.R(0, 0, 360, end + 22, k.G) + k.print(0, end + 22, 360, 110, k.G, (u, v) => 1.15 - v * 1.25, {pitch: 14}) + k.print(0, 0, 360, 96, k.Q, (u, v) => .7 - v * .9, {pitch: 14}) + k.phrase(t, p.text, {accent: p.accent, x: 162, y: 160, size: 78, room: 268, a: 'middle', up: s => s.toUpperCase(), key: (x, y, s, z, w, q) => k.R(x - 4, y - z * .8, (w + 8) * q, z * .88, k.Q) + k.T(x, y, s, z, q > .5 ? k.on(k.Q) : k.K)});
}, cuttings(k, p, t) {
  const deep = k.deep(p.text, 40, 256, 4, 1.24), h = deep + 96; return k.ground(t) + k.in(t, .5, k.held(48, 120 + h - 20, 264, 440 - h + 20, k.photo(0, 38, 112 + h - 20, 284, 460 - h + 20, 1.05), {i: 1, big: true})) + k.in(t, 0, k.article(22, 96, 280, h, 2, -1)) + k.phrase(t, p.text, {accent: p.accent, x: 162, y: 154, size: 40, room: 256, lead: 1.24, a: 'middle', key: (x, y, s, z, w, q) => k.marked(x, y, w, z, q) + k.T(x, y, s, z, k.N), word: (x, y, s, z) => k.T(x, y, s, z, k.N)});
}}});
