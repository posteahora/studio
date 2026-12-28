// Two sides of one thing, one above the other: before and now, theirs and yours. A full screen.
// Props: images (two), first and second {title, value}. The second is the one that wins. times: when each is said.
import {make, part} from '../../kit.js';

export const meta = {duration: 4, live: true, says: true};
export const defaults = {images: [], first: {title: 'Before', value: '3 hours'}, second: {title: 'Now', value: '20 min'}};

export const mount = make({defaults, beats: [.1, 1.2], draw: {chapter(k, p, t) {
  const half = (o, i, a) => { const y = 92 + i * 250; return k.in(t, a, k.held(34, y, 292, 164, k.photo(i, 26, y - 8, 308, 180, 1.04), {i, big: true}) + k.T(34, y + 210, o.title, 27, k.K, {fit: 150}) + k.T(326, y + 210, o.value, 32, i ? k.second : k.S, {a: 'end', fit: 140}), i); }; return k.ground(t) + k.aside(half(p.first, 0, .2) + half(p.second, 1, 1.3));
}, file(k, p, t) {
  const half = (o, i, a) => { const x = i ? 180 : 40, y = i ? 316 : 86; return k.in(t, a, k.held(x, y, 140, 190, k.photo(i, x - 8, y - 8, 156, 206, 1.04), {i, big: true}) + k.T(i ? 40 : 196, y + 80, o.title, 26, k.K, {fit: 130}) + (i ? k.stamp(100, y + 126, o.value, 27) : k.T(196, y + 122, o.value, 34, k.S, {fit: 130})), i); }; return k.ground(t) + k.aside(half(p.first, 0, .2) + half(p.second, 1, 1.3) + k.R(36, 298, 288, 1, k.K, 0, .4));
}, map(k, p, t) {
  const half = (o, i, a) => { const x = i ? 184 : 24, y = i ? 236 : 92; return k.in(t, a, k.held(x, y, 152, 214, k.photo(i, x - 8, y - 8, 168, 230, 1.04), {i, big: true}) + k.cartouche(x - 2, y + 200, 156, 88, i ? k.Q : k.W, i ? k.on(k.Q) : k.K) + k.T(x + 76, y + 234, o.title, 22, k.inkOf(i === 1), {a: 'middle', fit: 134}) + k.T(x + 76, y + 270, o.value, 31, k.inkOf(i === 1), {a: 'middle', fit: 134}), i); }; return k.ground(t) + k.aside(half(p.first, 0, .2) + k.way([[180, 180], [250, 150], [262, 214]], part(t, .8, .6)) + half(p.second, 1, 1.3));
}}});
