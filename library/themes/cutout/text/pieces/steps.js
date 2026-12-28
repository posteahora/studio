// Two to four steps, each with a picture of the user's own. A full screen.
// Props: images (one for each step), items (one to three words each). times: when each step is said.
import {make} from '../../kit.js';

export const meta = {duration: 4.2, live: true, says: true};
export const defaults = {images: [], items: ['Pick a topic', 'Film it', 'Post today']};

export const mount = make({defaults, beats: [.3, 1.1, 1.9, 2.7], draw(k, p, t) {
  const n = Math.min(4, p.items.length), h = 480 / n; return k.ground(t) + k.aside(p.items.slice(0, n).map((s, i) => { const y = 88 + i * h, x = 18 + i * 14, a = .3 + i * .8; return k.in(t, a, k.held(x + 176, y, 118, h - 22, k.photo(i, x + 170, y - 6, 130, h - 10), {i}) + k.slip(x, y + 14, 196, h - 48, {i: i + 1, on: i === n - 1}) + k.number(x + 26, y + 14 + (h - 48) / 2, i + 1, 34, i === n - 1) + k.head(x + 52, y + h / 2 - 1 - (k.wrap(s, 26, 134, 2).rows.length - 1) * 13, s, 26, k.inkOf(i === n - 1), {room: 134, a: 'start'}), i); }).join(''));
}});
