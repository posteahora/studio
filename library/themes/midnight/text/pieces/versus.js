// Two sides of one thing, one above the other: before and now, theirs and yours. A full screen.
// Props: images (two), first and second {title, value}. The second is the one that wins. times: when each is said.
import {make, part} from '../../kit.js';

export const meta = {duration: 4, live: true, says: true};
export const defaults = {images: [], first: {title: 'Before', value: '3 hours'}, second: {title: 'Now', value: '20 min'}};

export const mount = make({defaults, beats: [.1, 1.2], draw: {fog(k, p, t) {
  const half = (o, i, a) => { const y = i * 320, q = part(t, a, .9); return k.g({o: q}, k.sunk(0, y, 360, 320, k.photo(i, 0, y, 360, 320, 1.1 - .06 * q)) + k.R(0, y, 360, 320, k.G, 0, i ? .3 : .5) + k.fade(0, y + (i ? 30 : 150), 360, 140, [[0, k.G, 0], [.5, k.G, .7], [1, k.G, 0]])) + k.in(t, a + .3, k.M(162, y + (i ? 80 : 206), o.title, 27, k.K, {a: 'middle', fit: 268}) + k.risen(180, y + (i ? 132 : 258), o.value.toUpperCase(), 45, i ? k.second : k.K, part(t, a + .4, 1), {fit: 290}), i); }; return k.R(0, 0, 360, 640, k.G) + half(p.first, 0, 0) + half(p.second, 1, 1.2);
}, footage(k, p, t) {
  const half = (o, i, a) => { const y = 98 + i * 238; return k.in(t, a, k.held(34, y, 292, 160, k.photo(i, 26, y - 8, 308, 176, 1.04), {i}) + k.T(34, y + 202, o.title.toUpperCase(), 32, k.S, {fit: 130}) + k.T(326, y + 206, o.value.toUpperCase(), 44, i ? k.Q : k.K, {a: 'end', fit: 170}), i); }; return k.grain() + k.aside(half(p.first, 0, .2) + half(p.second, 1, 1.3)) + k.finder(t);
}, clues(k, p, t) {
  const half = (o, i, a) => { const x = i ? 176 : 28, y = i ? 322 : 90; return k.in(t, a, k.held(x, y, 158, 200, k.photo(i, x - 8, y - 8, 174, 216, 1.04), {i, big: true, turn: i ? 2.4 : -2.6}) + k.note(i ? 22 : 186, y + 54, 150, 112, i + 2) + k.T(i ? 97 : 261, y + 96, o.title, 29, k.CS, {a: 'middle', fit: 128}) + k.T(i ? 97 : 261, y + 140, o.value, 39, i ? k.Q : k.N, {a: 'middle', fit: 130}), i); }; return k.ground(t) + k.aside(half(p.first, 0, .2) + half(p.second, 1, 1.3) + k.tie([107, 95], [255, 327], part(t, 1.6, .6)));
}}});
