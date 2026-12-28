// Two sides of one thing, one above the other: before and now, theirs and yours. A full screen.
// Props: images (two), first and second {title, value}. The second is the one that wins. times: when each is said.
import {glide, make, part} from '../../kit.js';

export const meta = {duration: 4, live: true, says: true};
export const defaults = {images: [], first: {title: 'Before', value: '3 hours'}, second: {title: 'Now', value: '20 min'}};

export const mount = make({defaults, beats: [.1, 1.2], draw: {atelier(k, p, t) {
  const half = (o, i, a) => { const x = i ? 192 : 24; return k.in(t, a, k.held(x, 102 + i * 34, 138, 320, k.photo(i, x - 8, 94 + i * 34, 154, 336, 1.04), {i, big: true}) + k.M(x, 466 + i * 34, o.title, 23, i ? k.K : k.S, {fit: 142}) + k.T(x, 508 + i * 34, o.value, 36, i ? k.second : k.K, {fit: 144}), i); }; return k.ground(t) + k.aside(half(p.first, 0, .2) + half(p.second, 1, 1.3));
}, issue(k, p, t) {
  const half = (o, i, a) => { const q = glide(part(t, a, .6)), y = i * 320; return k.clip(i ? 360 * (1 - q) : 0, y, 360 * q, 320, k.photo(i, 0, y, 360, 320, 1.05)) + k.in(t, a + .3, k.strip(20, y + (i ? 24 : 186), 176, 36, i === 1) + k.M(32, y + (i ? 48 : 210), o.title, 21, i ? k.W : k.N, {fit: 152}) + k.R(20, y + (i ? 60 : 222), 236, 74, i ? k.G : k.N) + k.T(32, y + (i ? 118 : 280), o.value.toUpperCase(), 60, i ? k.K : k.W, {fit: 212}), i); }; return k.R(0, 0, 360, 640, k.G) + half(p.first, 0, 0) + half(p.second, 1, 1.2) + k.R(0, 317, 360 * part(t, 1.2, .5), 6, k.G);
}, vitrine(k, p, t) {
  const half = (o, i, a) => { const y = 92 + i * 246; return k.in(t, a, k.held(24, y, 312, 230, k.photo(i, 16, y - 8, 328, 246, 1.04), {i, big: true}) + k.g({}, k.R(36, y + 146, 288, 72, i ? k.Q : k.CARD, 20, i ? 1 : .8)) + k.M(54, y + 190, o.title, 23, i ? k.on(k.Q) : k.K, {fit: 118}) + k.T(306, y + 193, o.value, 32, i ? k.on(k.Q) : k.K, {a: 'end', fit: 150}), i); }; return k.ground(t) + k.aside(half(p.first, 0, .2) + half(p.second, 1, 1.3));
}}});
