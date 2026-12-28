// Two sides of one thing, one above the other: before and now, theirs and yours. A full screen.
// Props: images (two), first and second {title, value}. The second is the one that wins. times: when each is said.
import {make} from '../../kit.js';

export const meta = {duration: 4, live: true, says: true};
export const defaults = {images: [], first: {title: 'Before', value: '3 hours'}, second: {title: 'Now', value: '20 min'}};

export const mount = make({defaults, beats: [.1, 1.2], draw: {bridge(k, p, t) {
  const half = (o, i, a) => { const x = i ? 188 : 28; return k.in(t, a, k.held(x, 100, 144, 330, k.photo(i, x - 6, 92, 156, 346, 1.04), {i}) + k.slip(x - 4, 446, 152, 96, {i, on: i === 1}) + k.M(x + 72, 480, o.title, 22, k.inkOf(i === 1), {a: 'middle', fit: 130}) + k.T(x + 72, 520, o.value, 32, k.inkOf(i === 1), {a: 'middle', fit: 132}), i); }; return k.ground(t) + k.aside(half(p.first, 0, .2) + half(p.second, 1, 1.3));
}, terminal(k, p, t) {
  const half = (o, i, a) => { const y = 84 + i * 244; return k.in(t, a, k.held(27, y, 306, 156, k.photo(i, 20, y - 6, 320, 168, 1.04), {i}) + k.box(24, y + 163, 312, 58, {on: i === 1}) + k.M(38, y + 200, o.title, 22, k.inkOf(i === 1), {fit: 130}) + k.T(324, y + 202, o.value, 30, i ? k.inkOf(true) : k.Q, {a: 'end', fit: 160}), i); }; return k.ground(t) + k.aside(half(p.first, 0, .2) + half(p.second, 1, 1.3));
}, coast(k, p, t) {
  const half = (o, i, a) => { const y = 88 + i * 246; return k.in(t, a, k.held(i ? 70 : 22, y, 268, 220, k.photo(i, i ? 62 : 14, y - 8, 284, 236, 1.04), {i}) + k.sign(i ? 26 : 158, y + 126, 176, 82, {on: i === 1}) + k.M(i ? 114 : 246, y + 156, o.title, 22, i ? k.inkOf(true) : k.K, {a: 'middle', fit: 150}) + (i ? k.T(114, y + 194, o.value, 32, k.inkOf(true), {a: 'middle', fit: 156}) : k.neon(246, y + 194, o.value, 32, k.Q, {a: 'middle', fit: 156})), i); }; return k.ground(t) + k.aside(half(p.first, 0, .2) + half(p.second, 1, 1.3));
}}});
