// Two sides of one thing, one above the other: before and now, theirs and yours. A full screen.
// Props: images (two), first and second {title, value}. The second is the one that wins. times: when each is said.
import {glide, make, mix, part} from '../../kit.js';

export const meta = {duration: 4, live: true, says: true};
export const defaults = {images: [], first: {title: 'Before', value: '3 hours'}, second: {title: 'Now', value: '20 min'}};

export const mount = make({defaults, beats: [.1, 1.2], draw: {panel(k, p, t) {
  const num = s => parseFloat(String(s).replace(',', '.')) || 0, side = (o, i) => { const y = 88 + i * 208, q = glide(part(t, .3 + i * 1.1, .8)); return k.in(t, .1 + i * 1.1, k.card(20, y, 320, 196) + k.clip(20, y, 320, 112, k.photo(i, 20, y, 320, 150, 1.06 - .06 * q), 16) + k.R(20, y + 96, 320, 20, k.W) + k.T(38, y + 140, o.title, 26, k.K, {fit: 130, weight: 500}) + k.T(322, y + 140, o.value, 26, i ? k.Q : k.S, {a: 'end', fit: 146, weight: 500}) + k.bar(38, y + 162, 284, 9, (i ? .28 : .9) * q, {on: Boolean(i), i: 2}), i); }; return k.map(t) + k.route([[300, 660], [286, 560], [330, 508]], glide(part(t, .2, 1))) + k.aside(side(p.first, 0) + side(p.second, 1));
}, nightlight(k, p, t) {
  const q = glide(part(t, 1.2, .7)), half = (o, i, y, a) => k.in(t, a, k.T(28, y, o.title, 40, k.K, {fit: 268}) + k.M(28, y + 38, o.value, 27, i ? k.Q : k.S, {fit: 268}), i); return k.R(0, 0, 360, 640, k.G) + k.clip(0, 0, 360, 320, k.photo(0, 0, 0, 360, 320, 1.05)) + k.R(0, 0, 360, 320, k.G, 0, .56) + k.clip(0, 320, 360, 320 * q, k.photo(1, 0, 320, 360, 320, 1.08 - .08 * q)) + k.fade(0, 320, 360, 320 * q, [[0, k.G, .6], [1, k.G, .3]]) + k.beam(0, 320, 360, glide(part(t, .9, .6))) + half(p.first, 0, 216, .2) + half(p.second, 1, 402, 1.4);
}, showroom(k, p, t) {
  const q = glide(part(t, 1.1, .6)), y = mix(640, 320, q), words = (o, i, v, a) => k.in(t, a, k.T(162, v, o.title, 36, k.CK, {a: 'middle', fit: 268}) + k.M(162, v + 33, o.value, 25, k.CK, {a: 'middle', fit: 268}), i); return k.clip(0, 0, 360, y - 1, k.photo(0, 0, 0, 360, mix(640, 319, q), 1.05)) + k.fade(0, 0, 360, y - 1, [[0, k.N, .3], [1, k.N, .74]]) + k.clip(0, y + 1, 360, 320, k.photo(1, 0, y + 1, 360, 319, 1.05) + k.fade(0, y + 1, 360, 319, [[0, k.N, .68], [.6, k.N, .5], [1, k.N, .3]])) + words(p.first, 0, 250, .2) + words(p.second, 1, 404, 1.4);
}}});
