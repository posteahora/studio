// Two to four steps, each with a picture of the user's own. A full screen.
// Props: images (one for each step), items (one to three words each). times: when each step is said.
import {make} from '../../kit.js';

export const meta = {duration: 4.2, live: true, says: true};
export const defaults = {images: [], items: ['Pick a topic', 'Film it', 'Post today']};

export const mount = make({defaults, beats: [.3, 1.1, 1.9, 2.7], draw: {knitted(k, p, t) {
  const n = Math.min(4, p.items.length), h = 640 / (n + 1), y0 = h * .75; return k.jumper() + k.aside(p.items.slice(0, n).map((s, i) => { const y = y0 + i * h - 6, v = h - 16, a = .3 + i * .8, z = Math.min(46, v * .5), w = k.wrap(s, z, 172, 2); return k.in(t, a, k.patch(16, y, 328, v) + k.T(48, y + v / 2 + 24, i + 1, 76, k.Q, {a: 'middle', fit: 44}) + k.head(82, y + v / 2 + w.size * .31 - (w.rows.length - 1) * w.size * .39, s, z, k.K, {room: 150}) + k.pic(i, 242, y + 12, 90, v - 24), i); }).join(''));
}, evening(k, p, t) {
  const n = Math.min(4, p.items.length), h = Math.min(130, 392 / n), r = Math.min(46, h / 2 - 13); return k.ground(t) + k.aside(p.items.slice(0, n).map((s, i) => { const y = 104 + i * h + h / 2, a = .3 + i * .8, w = k.wrap(s, 37, 220 - r, 2); return k.in(t, a, k.R(30 + r - 5, y - r - 8, 10, 9, k.Q, 2) + k.gold(30, y - r, 2 * r, 2 * r, k.photo(i, 30, y - r, 2 * r, 2 * r), r) + k.T(48 + 2 * r, y + 10, i + 1, 40, k.Q, {fit: 30}) + k.head(80 + 2 * r, y + 10 - (w.rows.length - 1) * 17, s, 37, k.K, {room: 246 - 2 * r}), i); }).join(''));
}, paper(k, p, t) {
  const n = Math.min(4, p.items.length), h = Math.min(132, 396 / n); return k.sky(t) + k.aside(p.items.slice(0, n).map((s, i) => { const y = 92 + i * h, a = .3 + i * .8, v = h - 14; return k.in(t, a, k.raised(k.R(24, y, 312, v, k.snow, 18), {y: 4, b: 9, o: .17}) + k.clip(32, y + 8, 116, v - 16, k.photo(i, 32, y + 8, 116, v - 16), 12) + k.O(150, y + 24, 16, k.Q) + k.T(150, y + 31, i + 1, 20, k.on(k.Q), {a: 'middle', fit: 22}) + k.head(172, y + v / 2 + 10 - (k.wrap(s, 28, 152, 2).rows.length - 1) * 15, s, 28, k.K, {room: 152}), i); }).join('')) + k.town(526);
}}});
