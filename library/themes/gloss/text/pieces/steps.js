// Two to four steps, each with a picture of the user's own. A full screen.
// Props: images (one for each step), items (one to three words each). times: when each step is said.
import {glide, make, part} from '../../kit.js';

export const meta = {duration: 4.2, live: true, says: true};
export const defaults = {images: [], items: ['Pick a topic', 'Film it', 'Post today']};

export const mount = make({defaults, beats: [.3, 1.1, 1.9, 2.7], draw: {atelier(k, p, t) {
  const n = Math.min(4, p.items.length), h = 480 / n; return k.ground(t) + k.aside(p.items.slice(0, n).map((s, i) => { const y = 92 + i * h, a = .3 + i * .8, side = i % 2; return k.in(t, a, k.held(side ? 22 : 204, y, 126, h - 30, k.photo(i, side ? 14 : 196, y - 8, 142, h - 14), {i}) + k.T(side ? 176 : 30, y + 46, i + 1, 48, k.second) + k.head(side ? 176 : 30, y + 82, s, 28, k.K, {room: 156, a: 'start'}), i); }).join(''));
}, issue(k, p, t) {
  const n = Math.min(4, p.items.length), h = 560 / n; return k.R(0, 0, 360, 640, k.G) + p.items.slice(0, n).map((s, i) => { const q = glide(part(t, .1 + i * .8, .6)), y = 80 + i * h; return k.clip(112, y, 248 * q, h - 5, k.photo(i, 112, y, 248, h - 5, 1.06)) + k.in(t, .3 + i * .8, k.T(56, y + h / 2 + 30, i + 1, 88, k.K, {a: 'middle', fit: 72}) + k.strip(96, y + h - 74, k.wideOf(s.toUpperCase(), 29) + 26 > 236 ? 236 : k.wideOf(s.toUpperCase(), 29) + 26, 44, i % 2 === 0) + k.T(109, y + h - 41, s.toUpperCase(), 29, i % 2 ? k.N : k.W, {fit: 187}), i); }).join('');
}, vitrine(k, p, t) {
  const n = Math.min(4, p.items.length), h = 480 / n; return k.ground(t) + k.aside(p.items.slice(0, n).map((s, i) => { const y = 92 + i * h, a = .3 + i * .8; return k.in(t, a, k.pane(24, y, 312, h - 14, {r: 26}) + k.held(200, y + 12, 124, h - 38, k.photo(i, 192, y + 4, 140, h - 22), {i}) + k.number(56, y + 40, i + 1, 32) + k.head(40, y + h - 34 - (k.wrap(s, 25, 148, 2).rows.length - 1) * 27, s, 25, k.K, {room: 148, a: 'start'}), i); }).join(''));
}}});
