// One large figure with what it counts and a picture of the user's. A full screen.
// Props: images (one), value ("+38", "12 %"), label (one or two words), note (a few words). times: when the figure is said.
import {countUp, make, part, soft} from '../../kit.js';

export const meta = {duration: 3.6, live: true, says: true};
export const defaults = {images: [], value: '+38', label: 'clients', note: 'in 30 days'};

export const mount = make({defaults, beats: [.3], draw: {front(k, p, t) {
  const q = soft(part(t, .3, .9)); return k.ground(t) + k.in(t, 0, k.T(22, 142, p.label, 44, k.K, {fit: 274})) + k.in(t, .2, k.R(16, 158, 292, 1.2, k.K) + k.T(22, 268, countUp(p.value, q), 124, k.Q, {fit: 240})) + k.in(t, .6, k.M(338, 256, p.note, 22, k.S, {a: 'end', fit: 120}) + k.R(16, 288, 292, 3, k.K)) + k.in(t, .4, k.plain(16, 304, 292, 226, k.photo(0, 14, 296, 332, 242, 1.05)) + k.columns(548, 7), 1);
}, dots(k, p, t) {
  const q = soft(part(t, .3, .9)); return k.R(0, 0, 360, 640, k.G) + k.print(0, 0, 360, 640, k.Q, (u, v) => { const d = Math.hypot((u - .5) * .6, v - .37); return q * (1.3 - Math.abs(d - .3) * 5) + .06; }, {pitch: 16}) + k.in(t, .2, k.O(162, 236, 142, k.W) + k.T(162, 278, countUp(p.value, q), 150, k.Q, {a: 'middle', fit: 236})) + k.in(t, .6, k.box(60, 326, 240, 66, k.N, k.Q) + k.T(162, 374, p.label, 46, k.W, {a: 'middle', fit: 216}), 1) + k.in(t, .8, k.framed(90, 420, 180, 150, k.photo(0, 82, 412, 196, 166, 1.04), {}) + k.tag(180, 584, p.note, 20, {a: 'middle', f: k.W, c: k.N}));
}, cuttings(k, p, t) {
  const q = soft(part(t, .3, .9)); return k.ground(t) + k.in(t, 0, k.held(36, 310, 288, 262, k.photo(0, 18, 300, 286, 282, 1.05), {i: 0, big: true})) + k.in(t, .2, k.article(34, 96, 292, 222, 2, -1.2) + k.M(56, 130, p.note, 19, k.CS, {fit: 240}) + k.R(56, 140, 248, 1, k.N, 0, .5)) + k.in(t, .4, k.T(176, 232, countUp(p.value, q), 92, k.N, {a: 'middle', fit: 210})) + k.loop(176, 200, 116, 52, k.ink, part(t, 1.1, .6), 3.6, 2) + k.in(t, .7, k.marked(180 - k.wide(p.label, 30) / 2, 290, k.wide(p.label, 30), 30, part(t, .9, .4)) + k.T(162, 290, p.label, 30, k.N, {a: 'middle', fit: 260}), 1);
}}});
