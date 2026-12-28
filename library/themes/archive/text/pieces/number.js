// One large figure with what it counts and a picture of the user's. A full screen.
// Props: images (one), value ("+38", "12 %"), label (one or two words), note (a few words). times: when the figure is said.
import {countUp, glide, make, part, soft} from '../../kit.js';

export const meta = {duration: 3.6, live: true, says: true};
export const defaults = {images: [], value: '+38', label: 'clients', note: 'in 30 days'};

export const mount = make({defaults, beats: [.3], draw: {chapter(k, p, t) {
  const q = soft(part(t, .3, .9)); return k.ground(t) + k.in(t, 0, k.held(44, 292, 272, 272, k.photo(0, 34, 282, 292, 292, 1.05), {i: 0, big: true})) + k.g({o: q}, k.halo(180, 180, 170, k.second, .4)) + k.in(t, .3, k.T(180, 204, countUp(p.value, q), 104, k.K, {a: 'middle', fit: 290})) + k.in(t, .7, k.R(130, 220, 100, 1, k.second) + k.T(180, 252, p.label, 26, k.second, {a: 'middle', fit: 280}) + k.M(180, 278, p.note, 19, k.S, {a: 'middle', fit: 280}), 1);
}, file(k, p, t) {
  const q = soft(part(t, .3, .9)); return k.ground(t) + k.in(t, 0, k.held(52, 268, 256, 290, k.photo(0, 44, 260, 272, 306, 1.05), {i: 0, big: true})) + k.in(t, .3, k.T(180, 172, countUp(p.value, q), 92, k.K, {a: 'middle', fit: 270})) + k.in(t, .6, k.M(180, 206, p.note, 21, k.S, {a: 'middle', fit: 270})) + k.g({at: [196, 246], s: 1.7 - .7 * glide(part(t, 1, .3)), o: part(t, 1, .15)}, k.stamp(196, 246, p.label, 32));
}, map(k, p, t) {
  const q = soft(part(t, .3, .9)); return k.ground(t) + k.in(t, 0, k.O(180, 226, 128, k.W) + k.O(180, 226, 128, null, {stroke: k.K, sw: 1.8}) + k.O(180, 226, 120, null, {stroke: k.K, sw: .7}) + k.range(36).map(i => { const a = i / 18 * Math.PI; return k.line(180 + Math.cos(a) * 120, 226 + Math.sin(a) * 120, 180 + Math.cos(a) * 128, 226 + Math.sin(a) * 128, k.K, 1); }).join('')) + k.in(t, .3, k.T(180, 246, countUp(p.value, q), 84, k.Q, {a: 'middle', fit: 208}) + k.T(180, 282, p.label, 25, k.K, {a: 'middle', fit: 180}) + k.M(180, 306, p.note, 18, k.S, {a: 'middle', fit: 150})) + k.in(t, .6, k.held(60, 376, 240, 196, k.photo(0, 54, 370, 252, 208, 1.05), {i: 0, big: true}));
}}});
