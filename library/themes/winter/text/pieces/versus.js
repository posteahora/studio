// Two sides of one thing, one above the other: before and now, theirs and yours. A full screen.
// Props: images (two), first and second {title, value}. The second is the one that wins. times: when each is said.
import {glide, make, part} from '../../kit.js';

export const meta = {duration: 4, live: true, says: true};
export const defaults = {images: [], first: {title: 'Before', value: '3 hours'}, second: {title: 'Now', value: '20 min'}};

export const mount = make({defaults, beats: [.1, 1.2], draw: {knitted(k, p, t) {
  const half = (o, i, a) => { const y = 88 + i * 262; return k.in(t, a, k.patch(20, y, 320, i ? 244 : 248) + k.pic(i, 34, y + 14, 292, 126) + k.T(180, y + 178, o.title, 42, i ? k.Q : k.S, {a: 'middle', fit: 270}) + k.T(180, y + 218, o.value, 48, k.K, {a: 'middle', fit: 270}), i); }; return k.jumper() + k.aside(half(p.first, 0, .2) + half(p.second, 1, 1.4));
}, evening(k, p, t) {
  const half = (o, i, a) => { const y = 96 + i * 206; return k.in(t, a, k.gold(28, y, 304, 118, k.photo(i, 28, y, 304, 118, 1.05), 59) + k.T(180, y + 153, o.title, 38, i ? k.Q : k.K, {a: 'middle', fit: 290}) + k.M(180, y + 180, o.value, 27, i ? k.K : k.S, {a: 'middle', fit: 290, font: k.quill}), i); }; return k.tree() + k.garland(t, 52, {q: glide(part(t, 0, .9))}) + k.garland(t, 540, {a: 28, q: glide(part(t, .1, .9))}) + k.aside(half(p.first, 0, .2) + half(p.second, 1, 1.4));
}, paper(k, p, t) {
  const half = (o, i, a) => { const y = 92 + i * 200; return k.in(t, a, k.raised(k.R(24, y, 312, 186, k.snow, 20), {y: 4, b: 10, o: .18}) + k.clip(32, y + 8, 296, 104, k.photo(i, 32, y + 8, 296, 104, 1.05), 14) + k.T(44, y + 148, o.title, 30, k.K, {fit: 150}) + k.T(316, y + 148, o.value, 28, i ? k.Q : k.S, {a: 'end', fit: 130}) + k.R(44, y + 163, 272, 9, k.G, 5) + k.R(44, y + 163, 272 * (i ? .28 : .9) * glide(part(t, a + .2, .8)), 9, i ? k.Q : k.B, 5), i); }; return k.sky(t) + k.aside(half(p.first, 0, .2) + half(p.second, 1, 1.4)) + k.town(528);
}}});
