// Two to four steps, each with a picture of the user's own. A full screen.
// Props: images (one for each step), items (one to three words each). times: when each step is said.
import {make, part, soft} from '../../kit.js';

export const meta = {duration: 4.2, live: true, says: true};
export const defaults = {images: [], items: ['Pick a topic', 'Film it', 'Post today']};

export const mount = make({defaults, beats: [.3, 1.1, 1.9, 2.7], draw: {fog(k, p, t) {
  const n = Math.min(4, p.items.length), h = 560 / n; return k.R(0, 0, 360, 640, k.G) + p.items.slice(0, n).map((s, i) => { const y = 60 + i * h, a = .2 + i * .8, q = part(t, a, .8); return k.g({o: q}, k.sunk(0, y, 360, h, k.photo(i, 0, y, 360, h, 1.1 - .06 * soft(part(t, a, 3)))) + k.R(0, y, 360, h, k.G, 0, .5)) + k.in(t, a + .1, k.risen(180, y + h / 2 + 14, s.toUpperCase(), 34, k.K, part(t, a + .1, .9), {fit: 300}) + k.R(160, y + h / 2 + 28, 40, 1.2, k.second), i); }).join('');
}, footage(k, p, t) {
  const n = Math.min(4, p.items.length), at = p.items.slice(0, n).reduce((m, _, i) => t >= .3 + i * .8 ? i : m, 0), h = Math.min(50, 176 / n); return k.photo(at, 0, 0, 360, 640, 1.08 - .04 * part(t, .3 + at * .8, 1)) + k.R(0, 0, 360, 640, '#000000', 0, .18) + k.R(0, 0, 360, 640, k.light, 0, .5 * (1 - part(t, .3 + at * .8, .12)) * (at > 0)) + k.finder(t) + k.box(22, 494 - n * h, 280, n * h + 16) + p.items.slice(0, n).map((s, i) => k.in(t, .3 + i * .8, k.T(42, 494 - (n - 1 - i) * h - 6, `${k.two(i + 1)} ${s.toUpperCase()}`, 33, i === at ? k.Q : k.K, {fit: 254}), i)).join('');
}, clues(k, p, t) {
  const n = Math.min(4, p.items.length), h = 484 / n, spots = k.range(n).map(i => [i % 2 ? 250 : 106, 92 + i * h]); return k.ground(t) + k.aside(p.items.slice(0, n).map((s, i) => { const y = 88 + i * h, a = .3 + i * .8, side = i % 2; return k.in(t, a, k.held(side ? 180 : 36, y, 140, h - 18, k.photo(i, side ? 172 : 28, y - 8, 156, h - 2), {i}) + k.note(side ? 24 : 168, y + 30, 168, h - 66, i + 4) + k.number(side ? 48 : 192, y + 30 + (h - 66) / 2, i + 1, 30) + k.head(side ? 72 : 216, y + h / 2 + 5 - (k.wrap(s, 28, 114, 2).rows.length - 1) * 13, s, 28, k.N, {room: 114, a: 'start'}), i); }).join('') + spots.slice(1).map((b, i) => k.tie([spots[i][0], spots[i][1]], b, part(t, .8 + i * .8, .5))).join(''));
}}});
