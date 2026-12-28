// Two sides of one thing, one above the other: before and now, theirs and yours. A full screen.
// Props: images (two), first and second {title, value}. The second is the one that wins. times: when each is said.
import {glide, make, part} from '../../kit.js';

export const meta = {duration: 4, live: true, says: true};
export const defaults = {images: [], first: {title: 'Before', value: '3 hours'}, second: {title: 'Now', value: '20 min'}};

export const mount = make({defaults, beats: [.1, 1.2], draw: {front(k, p, t) {
  const half = (o, i, a) => { const x = i ? 186 : 22; return k.in(t, a, k.T(x, 134, o.title, 34, k.K, {fit: 150}) + k.plain(x, 152, 152, 218, k.photo(i, x - 8, 144, 168, 234, 1.04)) + k.R(x, 384, 152, 2.6, i ? k.Q : k.K) + k.T(x, 432, o.value, 42, i ? k.Q : k.K, {fit: 152}), i); }; return k.ground(t) + k.aside(half(p.first, 0, .2) + half(p.second, 1, 1.2) + k.R(179.5, 104, 1, 344, k.K) + k.in(t, .6, k.R(22, 456, 316, 1, k.K) + k.columns(470, 14)));
}, dots(k, p, t) {
  const half = (o, i, a) => { const y = i ? 318 : 0; return k.g({x: (i ? 380 : -380) * (1 - glide(part(t, a, .6)))}, k.clip(0, y, 360, 322, k.photo(i, 0, y - 10, 360, 342, 1.04)) + (i ? '' : k.clip(0, y, 360, 322, k.print(0, y, 360, 322, k.Q, (u, v) => .5 - .3 * v, {pitch: 9, o: .8}))) + k.box(24, y + (i ? 36 : 178), 200, 104, i ? k.Q : k.W, k.N) + k.T(124, y + (i ? 74 : 216), o.title, 34, i ? k.on(k.Q) : k.N, {a: 'middle', fit: 176}) + k.T(124, y + (i ? 126 : 268), o.value, 52, i ? k.on(k.Q) : k.N, {a: 'middle', fit: 176})); }; return k.ground(t) + half(p.first, 0, 0) + half(p.second, 1, 1.1) + k.R(0, 315, 360 * part(t, 1.2, .4), 6, k.N);
}, cuttings(k, p, t) {
  const half = (o, i, a) => { const y = 92 + i * 246; return k.in(t, a, k.held(i ? 150 : 24, y, 184, 200, k.photo(i, i ? 142 : 16, y - 8, 200, 216, 1.04), {i: i + 1}) + k.article(i ? 24 : 176, y + 86, 160, 102, i + 3, i ? 1.4 : -1.4) + k.T(i ? 104 : 256, y + 122, o.title, 22, k.N, {a: 'middle', fit: 138}) + (i ? k.marked(104 - k.wide(o.value, 30) / 2, y + 166, k.wide(o.value, 30), 30, part(t, a + .6, .4)) : '') + k.T(i ? 104 : 256, y + 166, o.value, 30, k.N, {a: 'middle', fit: 138}) + (i ? '' : k.scrawl([[206, y + 160], [306, y + 154]], k.ink, 3, part(t, 1.6, .4))), i); }; return k.ground(t) + k.aside(half(p.first, 0, .2) + half(p.second, 1, 1.3));
}}});
