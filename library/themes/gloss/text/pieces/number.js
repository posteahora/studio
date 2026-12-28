// One large figure with what it counts and a picture of the user's. A full screen.
// Props: images (one), value ("+38", "12 %"), label (one or two words), note (a few words). times: when the figure is said.
import {countUp, glide, make, part, soft} from '../../kit.js';

export const meta = {duration: 3.6, live: true, says: true};
export const defaults = {images: [], value: '+38', label: 'clients', note: 'in 30 days'};

export const mount = make({defaults, beats: [.3], draw: {atelier(k, p, t) {
  const q = soft(part(t, .3, .9)); return k.ground(t) + k.g({y: 330 * (1 - q)}, k.gold(150, 326, 210, 330)) + k.in(t, 0, k.clip(28, 350, 256, 222, k.photo(0, 20, 342, 272, 238, 1.05)) + k.outline(38, 360, 256, 222, k.light, 1.2, 0)) + k.in(t, .2, k.T(30, 226, countUp(p.value, q), 124, k.second, {fit: 266})) + k.in(t, .6, k.T(32, 276, p.label, 33, k.K, {fit: 264}) + k.M(32, 306, p.note, 22, k.S, {fit: 264}), 1);
}, issue(k, p, t) {
  const q = soft(part(t, .3, .9)); return k.photo(0, 0, 0, 360, 640, 1.1 - .1 * q) + k.R(0, 0, 360, 262 * glide(part(t, 0, .5)), k.G) + k.in(t, .2, k.T(20, 238, countUp(p.value, q), 176, k.K, {fit: 268})) + k.in(t, .6, k.strip(20, 262, 214, 54) + k.T(32, 302, p.label, 38, k.W, {fit: 190}) + k.strip(20, 316, 170, 40, false) + k.M(32, 343, p.note, 21, k.N, {fit: 146}), 1) + k.in(t, .9, k.barcode(276, 560), 2);
}, vitrine(k, p, t) {
  const q = soft(part(t, .3, .9)); return k.ground(t) + k.in(t, .1, k.pane(18, 96, 286, 206, {r: 28}) + k.T(162, 214, countUp(p.value, q), 104, k.K, {a: 'middle', fit: 250, weight: 400}) + k.M(162, 252, p.label, 26, k.K, {a: 'middle', fit: 260}) + k.M(162, 280, p.note, 19, k.S, {a: 'middle', fit: 260})) + k.in(t, .5, k.held(18, 318, 286, 256, k.photo(0, 18, 310, 324, 272, 1.05), {big: true}), 1);
}}});
