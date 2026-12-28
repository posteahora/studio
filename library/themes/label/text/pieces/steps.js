// Two to four steps, each with a picture of the user's own. A full screen.
// Props: images (one for each step), items (one to three words each). times: when each step is said.
import {glide, make, part} from '../../kit.js';

export const meta = {duration: 4.2, live: true, says: true};
export const defaults = {images: [], items: ['Pick a topic', 'Film it', 'Post today']};

export const mount = make({defaults, beats: [.3, 1.1, 1.9, 2.7], draw(k, p, t) {
  const n = Math.min(4, p.items.length), h = (544 - 10 * (n - 1)) / n, f = [k.Y, k.B, k.Q, k.W]; return k.R(0, 0, 360, 640, k.W) + p.items.slice(0, n).map((s, i) => { const y = 96 + i * (h + 10), a = .3 + i * .8, q = glide(part(t, a, .5)), c = k.on(f[i]); return q <= 0 ? '' : k.g({at: [162, y + h / 2], sy: q}, k.R(14, y, 296, h, f[i]) + k.T(30, y + Math.min(h / 2, 70) + 20, i + 1, 52, c) + k.head(74, y + Math.min(h / 2, 70) + 12 - (k.wrap(k.up(s), 30, 116, 3).rows.length - 1) * 15, s, 30, c, {room: 116, most: 3}) + k.clip(196, y + 8, 106, h - 16, k.photo(i, 196, y + 8, 106, h - 16))); }).join('');
}});
