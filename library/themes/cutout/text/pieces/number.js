// One large figure with what it counts and a picture of the user's. A full screen.
// Props: images (one), value ("+38", "12 %"), label (one or two words), note (a few words). times: when the figure is said.
import {countUp, glide, make, part, soft} from '../../kit.js';

export const meta = {duration: 3.6, live: true, says: true};
export const defaults = {images: [], value: '+38', label: 'clients', note: 'in 30 days'};

export const mount = make({defaults, beats: [.3], draw: {scissors(k, p, t) {
  const q = soft(part(t, .3, .9)); return k.ground(t) + k.in(t, 0, k.held(130, 300, 214, 262, k.photo(0, 120, 292, 234, 280, 1.05), {i: 0, big: true})) + k.g({at: [150, 220], s: .3 + .7 * glide(part(t, .15, .7)), turn: -12 * (1 - q)}, k.cutOf(k.pebble(150, 206, 134, 118, 1.4), k.Q)) + k.in(t, .3, k.T(150, 236, countUp(p.value, q), 104, k.on(k.Q), {a: 'middle', fit: 210})) + k.in(t, .8, k.g({turn: -4, at: [128, 352]}, k.card(24, 316, 204, 74, '#FFFFFF', 2) + k.T(126, 350, p.label, 30, k.K, {a: 'middle', fit: 180}) + k.M(126, 376, p.note, 19, k.CS, {a: 'middle', fit: 180})), 1);
}, letters(k, p, t) {
  const q = soft(part(t, .3, .9)); return k.ground(t) + k.in(t, 0, k.held(40, 296, 280, 268, k.photo(0, 24, 286, 274, 288, 1.05), {i: 0, big: true})) + k.in(t, .3, k.ransom(162, 206, countUp(p.value, q), 116, {a: 'middle', fit: 268, seed: 3})) + k.in(t, .8, k.cutting(66, 236, 228, 74, k.light, 4, -1.6) + k.T(162, 268, p.label, 28, k.N, {a: 'middle', fit: 204}) + k.M(162, 294, p.note, 18, k.CS, {a: 'middle', fit: 204}), 1);
}, layers(k, p, t) {
  const q = soft(part(t, .3, .9)); return k.photo(0, 0, 0, 360, 400, 1.12 - .12 * q) + [[250, k.fern, 2], [292, k.second, -2.4], [340, k.Q, 2]].map(([y, c, turn], i) => k.g({y: (680 - y) * (1 - glide(part(t, i * .14, .7)))}, k.torn(-40, y, 440, 700 - y, c, i, turn))).join('') + k.in(t, .5, k.T(162, 448, countUp(p.value, q), 92, k.on(k.Q), {a: 'middle', fit: 268})) + k.in(t, .8, k.T(162, 494, p.label, 30, k.on(k.Q), {a: 'middle', fit: 268}) + k.M(162, 524, p.note, 20, k.on(k.Q), {a: 'middle', fit: 268}), 1);
}}});
