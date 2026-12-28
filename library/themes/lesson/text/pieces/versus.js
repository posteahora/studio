// Two sides of one thing, one above the other: before and now, theirs and yours. A full screen.
// Props: images (two), first and second {title, value}. The second is the one that wins. times: when each is said.
import {glide, make, part} from '../../kit.js';

export const meta = {duration: 4, live: true, says: true};
export const defaults = {images: [], first: {title: 'Before', value: '3 hours'}, second: {title: 'Now', value: '20 min'}};

export const mount = make({defaults, beats: [.1, 1.2], draw: {slate(k, p, t) {
  const half = (o, i, a) => { const x = i ? 190 : 22; return k.in(t, a, k.T(x + 74, 130, o.title, 29, i ? k.Q : k.K, {a: 'middle', fit: 144}) + k.held(x, 148, 148, 262, k.photo(i, x - 6, 142, 160, 274, 1.04), {i, big: true}) + k.T(x + 74, 462, o.value, 35, i ? k.Q : k.K, {a: 'middle', fit: 146}) + (i ? '' : k.chalk([[x + 14, 454], [x + 134, 444]], k.S, 3, part(t, 1.7, .4))), i); }; return k.ground(t) + k.aside(k.chalk([[180, 104], [179, 300], [181, 500]], k.K, 2.4, glide(part(t, 0, .6))) + half(p.first, 0, .2) + half(p.second, 1, 1.2) + (() => { const w = Math.min(140, k.wideOf(p.second.value, 35)); return k.loop(264, 450, w / 2 + 12, 30, k.Q, part(t, 1.9, .5), 3, 3); })());
}, marker(k, p, t) {
  const half = (o, i, a) => { const y = 92 + i * 248; return k.in(t, a, k.held(i ? 164 : 26, y, 168, 214, k.photo(i, i ? 156 : 18, y - 8, 184, 230, 1.04), {i, big: true}) + (i ? k.smear(22, y + 118, Math.min(140, k.wideOf(o.value, 34)) + 10, 30, part(t, a + .6, .4)) : '') + k.T(i ? 26 : 210, y + 90, o.title, 27, k.K, {fit: 128}) + k.T(i ? 26 : 210, y + 144, o.value, 34, i ? k.K : k.S, {fit: 130}), i); }; return k.ground(t) + k.aside(half(p.first, 0, .2) + half(p.second, 1, 1.3) + k.ink([[272, 262], [262, 300], [236, 322]], k.Q, 3.4, part(t, 1, .4)) + k.ink([[252, 324], [236, 323], [238, 307]], k.Q, 3.4, part(t, 1.3, .15)));
}, blueprint(k, p, t) {
  const half = (o, i, a) => { const y = 94 + i * 246; return k.in(t, a, k.held(30, y, 300, 170, k.photo(i, 22, y - 8, 316, 186, 1.04), {i, big: true}) + (i ? k.R(27, y + 178, 306, 42, k.Q) : '') + k.M(38, y + 206, o.title, 22, i ? k.on(k.Q) : k.K, {fit: 130}) + k.T(324, y + 208, o.value, 30, i ? k.on(k.Q) : k.K, {a: 'end', fit: 150}), i); }; return k.ground(t) + k.aside(half(p.first, 0, .2) + half(p.second, 1, 1.3));
}}});
