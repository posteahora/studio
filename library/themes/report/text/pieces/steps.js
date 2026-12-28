// Two to four steps, each with a picture of the user's own. A full screen.
// Props: images (one for each step), items (one to three words each). times: when each step is said.
import {glide, make, part} from '../../kit.js';

export const meta = {duration: 4.2, live: true, says: true};
export const defaults = {images: [], items: ['Pick a topic', 'Film it', 'Post today']};

export const mount = make({defaults, beats: [.3, 1.1, 1.9, 2.7], draw(k, p, t) {
  const n = Math.min(4, p.items.length), h = 536 / n; return k.R(0, 0, 360, 640, k.G) + p.items.slice(0, n).map((s, i) => { const y = 104 + i * h, a = .3 + i * .8; return k.rule(28, y, 268, glide(part(t, a - .2, .6))) + k.in(t, a, k.M(28, y + 38, String(i + 1).padStart(2, '0'), 24, k.S) + k.head(28, y + 74, s, 28, k.K, {room: 130}), i) + k.shown(t, a, i, 176, y + 12, 184, h - 24); }).join('');
}});
