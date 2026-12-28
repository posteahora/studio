// Two to four steps, each with a picture of the user's own. A full screen.
// Props: images (one for each step), items (one to three words each). times: when each step is said.
import {glide, make, part} from '../../kit.js';

export const meta = {duration: 4.2, live: true, says: true};
export const defaults = {images: [], items: ['Pick a topic', 'Film it', 'Post today']};

export const mount = make({defaults, beats: [.3, 1.1, 1.9, 2.7], draw: {bridge(k, p, t) {
  const n = Math.min(4, p.items.length), h = 474 / n; return k.ground(t) + k.aside(k.R(43, 92, 1.4, (n - .5) * h * glide(part(t, .2, .8 * n)), k.Q, 0, .7) + p.items.slice(0, n).map((s, i) => { const y = 88 + i * h, a = .3 + i * .8, m = y + (h - 20) / 2; return k.in(t, a, k.O(43, m, 21, k.G) + k.O(43, m, 21, null, {stroke: k.Q, sw: 1.6}) + k.number(43, m, i + 1, 32) + k.held(204, y + 4, 124, h - 28, k.photo(i, 198, y - 2, 136, h - 16), {i}) + k.head(76, m + 9 - (k.wrap(s, 27, 114, 3).rows.length - 1) * 14, s, 27, k.K, {room: 114, a: 'start', most: 3}), i); }).join(''));
}, terminal(k, p, t) {
  const n = Math.min(4, p.items.length), h = 484 / n; return k.ground(t) + k.aside(p.items.slice(0, n).map((s, i) => { const y = 82 + i * h, a = .3 + i * .8; return k.in(t, a, k.R(24, y, 312, 36, k.Q) + k.T(34, y + 25, `[${i + 1}] ${s}`, 21, k.on(k.Q), {fit: 292}) + k.held(27.5, y + 39.5, 305, h - 55, k.photo(i, 20, y + 34, 320, h - 44), {i}), i); }).join(''));
}, coast(k, p, t) {
  const n = Math.min(4, p.items.length), h = 484 / n; return k.ground(t) + k.aside(p.items.slice(0, n).map((s, i) => { const y = 84 + i * h, a = .3 + i * .8, side = i % 2; return k.in(t, a, k.held(side ? 24 : 76, y, 260, h - 22, k.photo(i, side ? 16 : 68, y - 8, 276, h - 6), {i}) + k.sign(side ? 124 : 20, y + h - 84, 216, 54) + k.neon(side ? 148 : 44, y + h - 48, i + 1, 32, k.Q, {a: 'middle'}) + k.M(side ? 170 : 66, y + h - 50, s, 23, k.K, {fit: 158}), i); }).join(''));
}}});
