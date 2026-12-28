// Two to four steps, each with a picture of the user's own. A full screen.
// Props: images (one for each step), items (one to three words each). times: when each step is said.
import {glide, make, part} from '../../kit.js';

export const meta = {duration: 4.2, live: true, says: true};
export const defaults = {images: [], items: ['Pick a topic', 'Film it', 'Post today']};

export const mount = make({defaults, beats: [.3, 1.1, 1.9, 2.7], draw: {slate(k, p, t) {
  const n = Math.min(4, p.items.length), h = 484 / n; return k.ground(t) + k.aside(p.items.slice(0, n).map((s, i) => { const y = 92 + i * h, a = .3 + i * .8, side = i % 2; return k.in(t, a, k.held(side ? 22 : 196, y, 142, h - 30, k.photo(i, side ? 18 : 192, y - 4, 150, h - 22), {i}) + k.number(side ? 206 : 48, y + 30, i + 1, 36) + k.head(side ? 182 : 24, y + 82, s, 27, k.K, {room: 158, a: 'start'}), i); }).join(''));
}, marker(k, p, t) {
  const n = Math.min(4, p.items.length), h = 484 / n; return k.ground(t) + k.aside(p.items.slice(0, n).map((s, i) => { const y = 90 + i * h, a = .3 + i * .8; return k.in(t, a, k.held(202, y, 130, h - 24, k.photo(i, 194, y - 8, 146, h - 8), {i}) + k.number(46, y + h / 2 - 12, i + 1, 40) + k.head(80, y + h / 2 - 3 - (k.wrap(s, 26, 112, 3).rows.length - 1) * 14, s, 26, k.K, {room: 112, a: 'start', most: 3}), i) + (i < n - 1 ? k.ink([[46, y + h / 2 + 16], [46, y + h * 1.5 - 42]], k.Q, 3, part(t, a + .4, .4)) + k.ink([[38, y + h * 1.5 - 52], [46, y + h * 1.5 - 41], [54, y + h * 1.5 - 52]], k.Q, 3, part(t, a + .7, .15)) : ''); }).join(''));
}, blueprint(k, p, t) {
  const n = Math.min(4, p.items.length), h = 484 / n; return k.ground(t) + k.aside(p.items.slice(0, n).map((s, i) => { const y = 92 + i * h, a = .3 + i * .8; return k.in(t, a, k.held(30, y, 150, h - 34, k.photo(i, 24, y - 6, 162, h - 22), {i}) + k.number(216, y + 22, i + 1, 34) + k.head(200, y + 68, s, 26, k.K, {room: 136, a: 'start', most: 3}), i) + k.thin([184, y + 22], [198, y + 22], k.Q, 1.2, part(t, a + .4, .2)) + k.measure(27, y + h - 18, 156, '', glide(part(t, a + .3, .5))); }).join(''));
}}});
