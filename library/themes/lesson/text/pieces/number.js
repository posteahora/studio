// One large figure with what it counts and a picture of the user's. A full screen.
// Props: images (one), value ("+38", "12 %"), label (one or two words), note (a few words). times: when the figure is said.
import {countUp, glide, make, part, soft} from '../../kit.js';

export const meta = {duration: 3.6, live: true, says: true};
export const defaults = {images: [], value: '+38', label: 'clients', note: 'in 30 days'};

export const mount = make({defaults, beats: [.3], draw: {slate(k, p, t) {
  const q = soft(part(t, .3, .9)); return k.ground(t) + k.in(t, .2, k.T(162, 224, countUp(p.value, q), 122, k.K, {a: 'middle', fit: 262})) + k.loop(180, 184, 142, 70, k.Q, part(t, 1, .7), 3.4, 2) + k.in(t, .6, k.T(162, 296, p.label, 34, k.Q, {a: 'middle', fit: 268}) + k.M(162, 326, p.note, 24, k.K, {a: 'middle', fit: 268}), 1) + k.in(t, .8, k.held(32, 348, 260, 224, k.photo(0, 36, 340, 288, 240, 1.05), {i: 0, big: true}), 2);
}, marker(k, p, t) {
  const q = soft(part(t, .3, .9)); const w = Math.min(262, k.wideOf(p.value, 116)); return k.ground(t) + k.in(t, .2, k.T(30, 206, countUp(p.value, q), 116, k.Q, {fit: 262})) + k.smear(28, 216, w + 6, 16, glide(part(t, 1, .5))) + k.in(t, .6, k.T(30, 272, p.label, 32, k.K, {fit: 266}) + k.M(30, 300, p.note, 22, k.S, {fit: 266}), 1) + k.in(t, .8, k.held(62, 326, 258, 238, k.photo(0, 54, 318, 274, 254, 1.05), {i: 0, big: true}), 2) + k.ink([[34, 330], [30, 380], [44, 420]], k.Q, 3, part(t, 1.3, .4)) + k.ink([[32, 406], [45, 422], [52, 402]], k.Q, 3, part(t, 1.6, .2));
}, blueprint(k, p, t) {
  const q = soft(part(t, .3, .9)); const w = Math.min(262, k.wideOf(p.value, 116)); return k.ground(t) + k.in(t, .2, k.T(162, 206, countUp(p.value, q), 116, k.K, {a: 'middle', fit: 262})) + k.measure(180 - w / 2, 236, w, p.label, glide(part(t, .7, .7))) + [0, 1].map(i => k.thin([180 + (i ? w : -w) / 2, 108], [180 + (i ? w : -w) / 2, 246], k.Q, .9, part(t, .6, .4))).join('') + k.in(t, .9, k.held(32, 282, 260, 256, k.photo(0, 36, 274, 288, 272, 1.05), {i: 0, big: true}) + k.measure(41, 566, 278, p.note, glide(part(t, 1.3, .6)), k.K), 1);
}}});
