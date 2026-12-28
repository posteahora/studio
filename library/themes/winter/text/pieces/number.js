// One large figure with what it counts and a picture of the user's. A full screen.
// Props: images (one), value ("+38", "12 %"), label (one or two words), note (a few words). times: when the figure is said.
import {countUp, glide, make, part, soft} from '../../kit.js';

export const meta = {duration: 3.6, live: true, says: true};
export const defaults = {images: [], value: '+38', label: 'clients', note: 'in 30 days'};

export const mount = make({defaults, beats: [.3], draw: {knitted(k, p, t) {
  const q = soft(part(t, .3, 1)), y = k.sized(p.value, 190, 300) * .64; return k.jumper() + k.in(t, .05, k.patch(14, 88, 300, 236)) + k.in(t, .2, k.T(162, 146 + Math.min(96, y), countUp(p.value, q), 170, k.K, {a: 'middle', fit: 268})) + k.in(t, .6, k.T(162, 284, p.label, 40, k.Q, {a: 'middle', fit: 268}) + k.M(162, 306, p.note, 20, k.S, {a: 'middle', fit: 268}), 1) + k.in(t, .9, k.R(14, 338, 300, 268, k.G, 8) + k.clip(21, 345, 286, 254, k.photo(0, 21, 345, 286, 254, 1.06), 4) + k.thread(17, 341, 294, 262), 2);
}, evening(k, p, t) {
  const q = soft(part(t, .3, 1)); return k.tree() + k.garland(t, 58, {q: glide(part(t, 0, .9))}) + k.in(t, .2, k.T(162, 224, countUp(p.value, q), 160, k.K, {a: 'middle', fit: 268, weight: 300, ls: -.04})) + k.in(t, .6, k.M(162, 296, p.label, 36, k.Q, {a: 'middle', fit: 268, font: k.quill}) + k.M(162, 326, p.note, 25, k.K, {a: 'middle', fit: 268}), 1) + k.in(t, .8, k.gold(22, 346, 280, 252, k.photo(0, 22, 346, 280, 252, 1.06), 50), 2);
}, paper(k, p, t) {
  const q = soft(part(t, .3, 1)); return k.sky(t) + k.flake(44, 116, 15, 20 * t) + k.flake(322, 386, 13, -20 * t) + k.in(t, 0, k.raised(k.O(162, 210, 116, k.snow), {y: 5, b: 12, o: .18}) + k.raised(k.O(162, 210, 99, k.near), {y: 3, b: 6, o: .14})) + k.in(t, .2, k.T(162, 242, countUp(p.value, q), 90, k.Q, {a: 'middle', fit: 176})) + k.in(t, .6, k.T(162, 370, p.label, 34, k.K, {a: 'middle', fit: 268}) + k.M(162, 402, p.note, 24, k.K, {a: 'middle', fit: 268}), 1) + k.in(t, .9, k.hill(430, 8, k.snow, 1) + k.within(k.wave(440, 8, 1), k.photo(0, 0, 428, 360, 212)) + k.hill(616, 5, k.snow, 3) + k.fir(28, 640, .9) + k.fir(336, 642, 1), 2);
}}});
