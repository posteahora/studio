// Two to four steps, each with a picture of the user's own. A full screen.
// Props: images (one for each step), items (one to three words each). times: when each step is said.
import {make} from '../../kit.js';

export const meta = {duration: 4.2, live: true, says: true};
export const defaults = {images: [], items: ['Pick a topic', 'Film it', 'Post today']};

export const mount = make({defaults, beats: [.3, 1.1, 1.9, 2.7], draw: {prints(k, p, t) {
  const n = Math.min(4, p.items.length), h = 480 / n; return k.ground(t) + k.aside(p.items.slice(0, n).map((s, i) => { const y = 86 + i * h, a = .3 + i * .8, side = i % 2; return k.in(t, a, k.instant(side ? 200 : 30, y, 130, h - 8, k.photo(i, side ? 196 : 26, y - 4, 138, h), {i}) + k.number(side ? 46 : 192, y + h / 2 - 16, i + 1, 34) + k.head(side ? 74 : 220, y + h / 2 - 5 - (k.wrap(s, 35, 118, 2).rows.length - 1) * 16, s, 35, k.K, {room: 118, a: 'start'}), i); }).join(''));
}, film(k, p, t) {
  const n = Math.min(4, p.items.length), h = 520 / n; return k.ground(t) + k.aside(k.R(20, 46, 176, 548, k.N) + k.range(26).map(i => k.R(25, 52 + i * 21, 6, 10, k.G, 1.4, .85) + k.R(185, 52 + i * 21, 6, 10, k.G, 1.4, .85)).join('') + p.items.slice(0, n).map((s, i) => { const y = 60 + i * h, a = .3 + i * .8; return k.in(t, a, k.clip(38, y, 140, h - 12, k.photo(i, 32, y - 6, 152, h), 2) + k.M(214, y + h / 2 - 26, `${i + 1}A`, 21, k.Q) + k.head(214, y + h / 2 + 6 - (k.wrap(s, 28, 124, 2).rows.length - 1) * 6, s, 28, k.K, {room: 124, a: 'start'}), i); }).join(''));
}, sunlit(k, p, t) {
  const n = Math.min(4, p.items.length), h = 480 / n; return k.ground(t) + k.aside(p.items.slice(0, n).map((s, i) => { const y = 88 + i * h, a = .3 + i * .8; return k.in(t, a, k.held(34, y, 108, h - 16, k.photo(i, 26, y - 6, 124, h), {i, big: true}) + k.T(166, y + h / 2 - 22, i + 1, 40, k.Q) + k.head(166, y + h / 2 + 12, s, 32, k.K, {room: 168, a: 'start'}) + (i ? k.R(166, y - 8, 166, .8, k.K, 0, .4) : ''), i); }).join(''));
}}});
