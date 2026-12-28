// Two to four steps, each with a picture of the user's own. A full screen.
// Props: images (one for each step), items (one to three words each). times: when each step is said.
import {glide, make, part} from '../../kit.js';

export const meta = {duration: 4.2, live: true, says: true};
export const defaults = {images: [], items: ['Pick a topic', 'Film it', 'Post today']};

export const mount = make({defaults, beats: [.3, 1.1, 1.9, 2.7], draw: {panel(k, p, t) {
  const n = Math.min(4, p.items.length), h = Math.min(92, 382 / n), way = [[52, 262], [70, 176], [152, 158], [170, 92], [290, 66]], q = glide(part(t, .1, .5 + n * .8)); return k.map(t) + k.route(way, q) + p.items.slice(0, n).map((s, i) => { const y = 250 + i * h, at = k.along(way, (i + 1) / (n + .4)); return (t > .3 + i * .8 ? k.pop(t, .3 + i * .8, ...at, k.stop(...at, i + 1)) : '') + k.in(t, .3 + i * .8, k.card(14, y, 300, h - 12) + k.stop(52, y + (h - 12) / 2, i + 1) + k.head(80, y + (h - 12) / 2 + 9 - (k.wrap(s, 25, 166, 2).rows.length - 1) * 13, s, 25, k.K, {room: 166, weight: 500}) + k.clip(262, y, 78, h - 12, k.photo(i, 262, y, 78, h - 12), 14), i); }).join('');
}, nightlight(k, p, t) {
  const n = Math.min(4, p.items.length), h = Math.min(134, 400 / n); return k.cabin() + p.items.slice(0, n).map((s, i) => { const y = 98 + i * h, a = .3 + i * .8; return k.in(t, a, k.clip(28, y, 116, h - 24, k.photo(i, 28, y, 116, h - 24), 10) + k.head(164, y + (h - 24) / 2 + 11 - (k.wrap(s, 33, 168, 2).rows.length - 1) * 17, s, 33, k.K, {room: 132}), i) + k.beam(28, y + h - 11, 304 * (i + 1) / n, glide(part(t, a + .1, .7))); }).join('') + (n < 4 ? k.beam(0, 566, 360, glide(part(t, .1, .9))) : '');
}, showroom(k, p, t) {
  const n = Math.min(4, p.items.length), h = 640 / n; return k.R(0, 0, 360, 640, k.N) + p.items.slice(0, n).map((s, i) => { const q = i ? glide(part(t, .15 + i * .8, .5)) : 1, y = i * h; return k.clip(0, y + (640 - y) * (1 - q) + (i ? 2 : 0), 360, h, k.photo(i, 0, y, 360, h, 1.06) + k.fade(0, y, 360, h, [[0, k.N, .16], [1, k.N, .7]])) + k.R(0, y + (640 - y) * (1 - q), 360, h, k.N, 0, .2) + k.in(t, .3 + i * .8, k.T(162, Math.min(478, i ? y + h * .56 : h * .74), s, 32, k.CK, {a: 'middle', fit: 268}), i); }).join('');
}}});
