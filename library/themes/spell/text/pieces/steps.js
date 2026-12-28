// Two to four steps, each with a picture of the user's own. A full screen.
// Props: images (one for each step), items (one to three words each). times: when each step is said.
import {glide, make, part} from '../../kit.js';

export const meta = {duration: 4.2, live: true, says: true};
export const defaults = {images: [], items: ['Pick a topic', 'Film it', 'Post today']};

export const mount = make({defaults, beats: [.3, 1.1, 1.9, 2.7], draw: {parchment(k, p, t) {
  const n = Math.min(4, p.items.length), h = Math.min(126, 388 / n), r = Math.min(43, h / 2 - 9); return k.ground(t) + k.aside(p.items.slice(0, n).map((s, i) => { const y = 98 + i * h, a = .3 + i * .8; return k.in(t, a, k.inOval(34, y + 7, 2 * r + 20, h - 22, k.photo(i, 34, y + 7, 2 * r + 20, h - 22), 1.8) + k.head(2 * r + 74, y + h / 2 + 7 - (k.wrap(s, 31, 212 - 2 * r, 2).rows.length - 1) * 16, s, 31, k.K, {room: 212 - 2 * r}) + k.T(330, y + h / 2 + 4, k.roman(i + 1), 24, k.Q, {a: 'end', fit: 34}) + (i < n - 1 ? k.rule(2 * r + 74, y + h - 3, 256 - 2 * r, glide(part(t, a + .2, .6))) : ''), i); }).join(''));
}, castle(k, p, t) {
  const n = Math.min(4, p.items.length), h = Math.min(134, 396 / n); return k.ground(t) + k.aside(p.items.slice(0, n).map((s, i) => { const y = 98 + i * h, a = .3 + i * .8, v = h - 18, w = v * .72; return k.in(t, a, k.arched(34, y, w, v, k.photo(i, 34, y, w, v), {sw: 3.4}) + k.T(w + 58, y + v / 2 + 12, i + 1, 34, k.Q, {fit: 26}) + k.head(w + 88, y + v / 2 + 11 - (k.wrap(s, 30, 242 - w, 2).rows.length - 1) * 16, s, 30, k.K, {room: 242 - w}), i); }).join(''));
}, gazette(k, p, t) {
  const n = Math.min(4, p.items.length), h = Math.min(122, 390 / n); return k.ground(t) + k.aside(p.items.slice(0, n).map((s, i) => { const y = 114 + i * h, a = .3 + i * .8, w = k.wrap(s, 27, 178, 2), v = y + 32 + (w.rows.length - 1) * w.size * 1.08; return k.in(t, a, k.framed(24, y, 118, h - 16, k.photo(i, 24, y, 118, h - 16)) + k.head(158, y + 28, s, 27, k.K, {room: 178}) + k.print(158, v + 8, 176, Math.max(1, Math.floor((y + h - 22 - v) / 10))), i); }).join(''));
}}});
