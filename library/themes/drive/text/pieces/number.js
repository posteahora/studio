// One large figure with what it counts and a picture of the user's. A full screen.
// Props: images (one), value ("+38", "12 %"), label (one or two words), note (a few words). times: when the figure is said.
import {countUp, make, part, soft} from '../../kit.js';

export const meta = {duration: 3.6, live: true, says: true};
export const defaults = {images: [], value: '+38', label: 'clients', note: 'in 30 days'};

export const mount = make({defaults, beats: [.3], draw: {panel(k, p, t) {
  const q = soft(part(t, .3, 1)), m = String(p.value).match(/(\d+(?:[.,]\d+)?)\s*%/), share = m ? parseFloat(m[1].replace(',', '.')) / 100 : .72; return k.map(t) + k.R(0, 0, 360, 640, k.G, 0, .5) + k.arcs(162, 250, 128, share * q) + k.T(162, 284, countUp(p.value, q), 104, k.K, {a: 'middle', fit: 200, weight: 200, ls: -.06}) + k.in(t, .5, k.M(162, 322, p.label, 24, k.S, {a: 'middle', fit: 200})) + k.in(t, .8, k.card(14, 398, 300, 262) + k.clip(14, 398, 300, 262, k.photo(0, 14, 398, 300, 262, 1.08 - .08 * soft(part(t, .8, 3))), 16) + k.tag(36, 438, p.note, 19, {f: k.W, c: k.K}), 1);
}, nightlight(k, p, t) {
  const q = soft(part(t, .3, .9)); return k.cabin() + k.in(t, .2, k.T(162, 216, countUp(p.value, q), 128, k.K, {a: 'middle', fit: 268, weight: 200, ls: -.05})) + k.in(t, .5, k.T(162, 264, p.label, 32, k.K, {a: 'middle', fit: 268}) + k.M(162, 296, p.note, 23, k.S, {a: 'middle', fit: 268}), 1) + k.lit(t, .3, 0, 332, 308);
}, showroom(k, p, t) {
  const q = soft(part(t, .3, .9)); return k.full(0, t) + k.R(0, 0, 360, 640, k.N, 0, .42) + k.in(t, .2, k.T(162, 274, countUp(p.value, q), 124, k.CK, {a: 'middle', fit: 268, weight: 400, ls: -.05})) + k.in(t, .5, k.T(162, 318, p.label, 30, k.CK, {a: 'middle', fit: 268}) + k.M(162, 350, p.note, 23, k.CK, {a: 'middle', fit: 268}), 1);
}}});
