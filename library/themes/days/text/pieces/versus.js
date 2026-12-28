// Two sides of one thing, one above the other: before and now, theirs and yours. A full screen.
// Props: images (two), first and second {title, value}. The second is the one that wins. times: when each is said.
import {make} from '../../kit.js';

export const meta = {duration: 4, live: true, says: true};
export const defaults = {images: [], first: {title: 'Before', value: '3 hours'}, second: {title: 'Now', value: '20 min'}};

export const mount = make({defaults, beats: [.1, 1.2], draw: {prints(k, p, t) {
  const half = (o, i, a) => { const x = i ? 130 : 22, y = i ? 326 : 84; return k.in(t, a, k.instant(x, y, 208, 236, k.photo(i, x, y - 4, 216, 226, 1.04), {i, turn: i ? 3 : -4, big: true}) + k.g({at: [x + 104, y + 118], turn: i ? 3 : -4}, k.T(x + 104, y + 225, `${o.title}, ${o.value}`, 30, i ? k.Q : k.K, {a: 'middle', fit: 186})), i); }; return k.ground(t) + k.aside(half(p.first, 0, .1) + half(p.second, 1, 1.2));
}, film(k, p, t) {
  const half = (o, i, a) => { const y = 62 + i * 262; return k.in(t, a, k.held(0, y, 360, 190, k.photo(i, 0, y + 8, 360, 172, 1.04), {i, big: true}) + k.T(28, y + 230, o.title, 34, k.K, {fit: 160}) + k.T(296, y + 230, o.value, 38, i ? k.Q : k.S, {a: 'end', fit: 120}), i); }; return k.ground(t) + half(p.first, 0, .1) + half(p.second, 1, 1.2);
}, sunlit(k, p, t) {
  const half = (o, i, a) => { const x = i ? 188 : 24; return k.in(t, a, k.held(x, 130 + i * 40, 148, 270, k.photo(i, x - 10, 120 + i * 40, 168, 290, 1.04), {i, big: true}) + k.T(x + 74, 438 + i * 40, o.title, 32, k.K, {a: 'middle', fit: 148}) + k.T(x + 74, 482 + i * 40, o.value, 40, i ? k.Q : k.S, {a: 'middle', fit: 148}), i); }; return k.ground(t) + k.aside(half(p.first, 0, .2) + half(p.second, 1, 1.2));
}}});
