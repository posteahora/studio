// Two to four steps, each with a picture of the user's own. A full screen.
// Props: images (one for each step), items (one to three words each). times: when each step is said.
import {make} from '../../kit.js';

export const meta = {duration: 4.2, live: true, says: true};
export const defaults = {images: [], items: ['Pick a topic', 'Film it', 'Post today']};

export const mount = make({defaults, beats: [.3, 1.1, 1.9, 2.7], draw: {front(k, p, t) {
  const n = Math.min(4, p.items.length), h = 474 / n; return k.ground(t) + k.aside(p.items.slice(0, n).map((s, i) => { const y = 98 + i * h, a = .3 + i * .8; return k.in(t, a, k.T(24, y + h * .5 + 18, i + 1, 62, k.Q) + k.head(68, y + h / 2 - (k.wrap(s, 29, 146, 2).rows.length - 1) * 15 + 8, s, 29, k.K, {room: 146, a: 'start'}) + k.plain(220, y + 8, 118, h - 22, k.photo(i, 214, y + 2, 130, h - 10)) + k.R(22, y + h - 2, 316, 1, k.K), i); }).join(''));
}, dots(k, p, t) {
  const n = Math.min(4, p.items.length), h = 480 / n; return k.ground(t) + k.aside(p.items.slice(0, n).map((s, i) => { const y = 88 + i * h, a = .3 + i * .8, side = i % 2; return k.in(t, a, k.framed(side ? 22 : 218, y, 118, h - 22, k.photo(i, side ? 16 : 212, y - 6, 130, h - 10), {}) + k.O(side ? 178 : 54, y + (h - 22) / 2, 32, k.Q) + k.T(side ? 178 : 54, y + (h - 22) / 2 + 18, i + 1, 52, k.on(k.Q), {a: 'middle'}) + k.head(side ? 220 : 96, y + (h - 22) / 2 + 13 - (k.wrap(s, 38, 116, 2).rows.length - 1) * 17, s, 38, k.K, {room: 116, a: 'start'}), i); }).join(''));
}, cuttings(k, p, t) {
  const n = Math.min(4, p.items.length), h = 480 / n; return k.ground(t) + k.aside(p.items.slice(0, n).map((s, i) => { const y = 88 + i * h, a = .3 + i * .8, side = i % 2; return k.in(t, a, k.held(side ? 26 : 200, y, 134, h - 20, k.photo(i, side ? 18 : 192, y - 8, 150, h - 4), {i}) + k.article(side ? 142 : 24, y + 14, 192, h - 48, i + 1, side ? .8 : -.8) + k.number(side ? 166 : 48, y + 14 + (h - 48) / 2, i + 1, 30) + k.head(side ? 192 : 74, y + h / 2 - 2 - (k.wrap(s, 22, 132, 2).rows.length - 1) * 13, s, 22, k.N, {room: 132, a: 'start'}), i); }).join(''));
}}});
