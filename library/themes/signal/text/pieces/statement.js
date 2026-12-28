// The main thought, a row at a time, its accent set apart. A full screen.
// Props: images (one), text (three to seven words), accent (a word or two of it). times: when the thought starts.
import {make, part} from '../../kit.js';

export const meta = {duration: 3.4, live: true, says: true};
export const defaults = {images: [], text: 'Start before you are ready', accent: 'ready'};

export const mount = make({defaults, beats: [.25], draw: {bridge(k, p, t) {
  const deep = k.deep(p.text, 47, 292, 4), end = 164 + deep; return k.ground(t) + k.phrase(t, p.text, {accent: p.accent, x: 34, y: 142, size: 47, room: 292, key: (x, y, s, z, w, q) => k.R(x - 5, y - z * .84, (w + 10) * q, z * 1.1, k.Q) + k.T(x, y, s, z, q > .5 ? k.on(k.Q) : k.K)}) + k.in(t, .5, k.held(34, end + 14, 292, 556 - end, k.photo(0, 28, end + 8, 304, 568 - end, 1.05), {big: true}) + k.scale(300, end + 44, 14, part(t, .6, 2), 20));
}, terminal(k, p, t) {
  const deep = k.deep(p.text, 41, 306, 4), end = 158 + deep, n = p.text.split(/\s+/).length; return k.ground(t) + k.phrase(t, p.text, {accent: p.accent, x: 24, y: 136, size: 41, room: 306, step: .16, word: (x, y, s, z) => k.T(x, y, s, z, k.K), key: (x, y, s, z, w, q) => k.R(x - 3, y - z * .82, (w + 6) * q, z * 1.08, k.Q) + k.T(x, y, s, z, q > .5 ? k.on(k.Q) : k.K)}) + k.in(t, .3 + n * .16, k.held(28, end + 10, 304, 572 - end, k.photo(0, 22, end + 4, 316, 584 - end, 1.05), {big: true}));
}, coast(k, p, t) {
  return k.sky(452, 132) + k.R(0, 0, 360, 640, k.G, 0, .34) + k.phrase(t, p.text, {accent: p.accent, x: 180, y: 190, size: 58, room: 306, lead: 1.12, a: 'middle', word: (x, y, s, z) => k.neon(x, y, s, z, k.blend(k.main, '#FFFFFF', .3)), key: (x, y, s, z, w, q) => k.neon(x, y, s, z, k.Q) + k.glow(k.R(x, y + 11, w * q, 3, k.blend(k.Q, '#FFFFFF', .5), 2), k.Q, 6)});
}}});
