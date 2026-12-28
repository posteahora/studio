// Two to four steps, each with a picture of the user's own. A full screen.
// Props: images (one for each step), items (one to three words each). times: when each step is said.
import {make} from '../../kit.js';

export const meta = {duration: 4.2, live: true, says: true};
export const defaults = {images: [], items: ['Pick a topic', 'Film it', 'Post today']};

export const mount = make({defaults, beats: [.3, 1.1, 1.9, 2.7], draw(k, p, t) {
  const n = Math.min(4, p.items.length), h = Math.min(170, 500 / n); return k.ground(t) + k.aside(p.items.slice(0, n).map((s, i) => { const y = 92 + i * h, a = .3 + i * .8, side = i % 2; return k.in(t, a, k.held(side ? 24 : 196, y, 140, h - 18, k.photo(i, side ? 20 : 192, y - 4, 148, h - 10), {i}) + k.slip(side ? 150 : 22, y + 12, 188, h - 44, {i: i + 1}) + k.number(side ? 176 : 48, y + 12 + (h - 44) / 2, i + 1, 34) + k.head(side ? 200 : 72, y + h / 2 - 2 - (k.wrap(s, 27, 128, 2).rows.length - 1) * 14, s, 27, k.inkOf(false), {room: 128, a: 'start'}), i); }).join(''));
}});
