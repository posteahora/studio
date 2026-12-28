// Two to four steps, each with a picture of the user's own. A full screen.
// Props: images (one for each step), items (one to three words each). times: when each step is said.
import {glide, make, part, range} from '../../kit.js';

export const meta = {duration: 4.2, live: true, says: true};
export const defaults = {images: [], items: ['Pick a topic', 'Film it', 'Post today']};

export const mount = make({defaults, beats: [.3, 1.1, 1.9, 2.7], draw(k, p, t) {
  const n = Math.min(4, p.items.length), h = Math.min(126, 386 / n), at = p.items.slice(0, n).reduce((m, _, i) => t >= .3 + i * .8 ? i : m, 0); return k.R(0, 0, 360, 640, k.G) + range(n).map(i => { const q = i ? glide(part(t, .3 + i * .8, .6)) : 1; return k.clip(214, 640 * (1 - q), 146, 640 * q, k.photo(i, 214, 0, 146, 640, 1.1 - .06 * q)); }).join('')
    + p.items.slice(0, n).map((s, i) => { const y = 104 + i * h; return k.in(t, .3 + i * .8, k.M(28, y + 48, i + 1, 48, k.Q) + k.head(66, y + 42, s, 29, k.K, {room: 134}) + (i < n - 1 ? k.rule(28, y + h - 8, 158) : ''), i); }).join('');
}});
