// Two to four steps, each with a picture of the user's own. A full screen.
// Props: images (one for each step), items (one to three words each). times: when each step is said.
import {make, part, soft} from '../../kit.js';

export const meta = {duration: 4.2, live: true, says: true};
export const defaults = {images: [], items: ['Pick a topic', 'Film it', 'Post today']};

export const mount = make({defaults, beats: [.3, 1.1, 1.9, 2.7], draw: {chapter(k, p, t) {
  const n = Math.min(4, p.items.length), h = 474 / n; return k.ground(t) + k.aside(p.items.slice(0, n).map((s, i) => { const y = 92 + i * h, a = .3 + i * .8, side = i % 2; return k.in(t, a, k.held(side ? 34 : 206, y, 120, h - 18, k.photo(i, side ? 26 : 198, y - 8, 136, h - 2), {i}) + k.T(side ? 176 : 40, y + h / 2 - 16, k.roman(i + 1), 36, k.second, {fit: 60}) + k.head(side ? 176 : 40, y + h / 2 + 14, s, 23, k.K, {room: 152, a: 'start'}), i); }).join(''));
}, file(k, p, t) {
  const n = Math.min(4, p.items.length), h = 470 / n; return k.ground(t) + k.aside(p.items.slice(0, n).map((s, i) => { const y = 88 + i * h, a = .3 + i * .8; return k.in(t, a, k.held(214, y, 106, h - 18, k.photo(i, 208, y - 6, 118, h - 6), {i}) + k.number(50, y + h / 2 - 14, i + 1, 34) + k.head(74, y + h / 2 - 4 - (k.wrap(s, 24, 132, 2).rows.length - 1) * 13, s, 24, k.K, {room: 132, a: 'start'}) + (i < n - 1 ? k.R(36, y + h - 8, 288, 1, k.K, 0, .35) : ''), i); }).join(''));
}, map(k, p, t) {
  const n = Math.min(4, p.items.length), h = 470 / n, spots = k.range(n).map(i => [i % 2 ? 250 : 104, 88 + i * h + h * .44]); return k.ground(t) + k.aside(k.way(spots, soft(part(t, .4, .8 * n))) + p.items.slice(0, n).map((s, i) => { const y = 88 + i * h, a = .3 + i * .8, side = i % 2; return k.in(t, a, k.held(side ? 190 : 34, y, 132, h - 24, k.photo(i, side ? 184 : 28, y - 6, 144, h - 12), {i}) + k.cartouche(side ? 30 : 152, y + h * .2, 178, 68) + k.T(side ? 52 : 174, y + h * .2 + 43, k.roman(i + 1), 25, k.Q, {a: 'middle', fit: 34}) + k.head(side ? 76 : 198, y + h * .2 + 42 - (k.wrap(s, 20, 122, 2).rows.length - 1) * 11, s, 20, k.K, {room: 122, a: 'start'}), i); }).join(''));
}}});
