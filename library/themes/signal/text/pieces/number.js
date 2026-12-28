// One large figure with what it counts and a picture of the user's. A full screen.
// Props: images (one), value ("+38", "12 %"), label (one or two words), note (a few words). times: when the figure is said.
import {countUp, make, part, soft} from '../../kit.js';

export const meta = {duration: 3.6, live: true, says: true};
export const defaults = {images: [], value: '+38', label: 'clients', note: 'in 30 days'};

export const mount = make({defaults, beats: [.3], draw: {bridge(k, p, t) {
  const q = soft(part(t, .3, .9)); return k.ground(t) + k.halo(180, 226, 210, k.Q, .22) + k.scale(180, 226, 118, q) + k.in(t, .2, k.T(180, 246, countUp(p.value, q), 84, k.K, {a: 'middle', fit: 196}) + k.M(180, 282, p.label, 23, k.Q, {a: 'middle', fit: 170})) + k.in(t, .6, k.held(40, 386, 280, 190, k.photo(0, 34, 380, 292, 202, 1.05), {i: 0, big: true}) + k.tag(52, 566, p.note, 19), 1);
}, terminal(k, p, t) {
  const q = soft(part(t, .3, .9)); const v = countUp(p.value, q); return k.ground(t) + k.in(t, .1, k.M(24, 122, `> ${p.label}`, 24, k.Q, {fit: 312})) + k.T(24, 232, v, 104, k.K, {fit: 268}) + k.cursor(30 + Math.min(268, k.wideOf(v, 104)), 232, 88, t) + k.bar(24, 258, 312, 22, q, {on: true}) + k.in(t, .5, k.M(24, 312, p.note, 21, k.S, {fit: 312})) + k.in(t, .7, k.held(28, 336, 304, 246, k.photo(0, 22, 330, 316, 258, 1.05), {big: true}), 1);
}, coast(k, p, t) {
  const q = soft(part(t, .3, .9)); return k.sky(440, 158) + k.in(t, .2, k.T(180, 284, countUp(p.value, q), 122, k.G, {a: 'middle', fit: 250})) + k.in(t, .6, k.sign(60, 330, 240, 92) + k.neon(180, 372, p.label, 34, k.Q, {a: 'middle', fit: 206}) + k.M(180, 404, p.note, 21, k.K, {a: 'middle', fit: 206}), 1);
}}});
