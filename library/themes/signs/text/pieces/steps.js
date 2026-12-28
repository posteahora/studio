// Two to four steps, each with a picture of the user's own. A full screen.
// Props: images (one for each step), items (one to three words each). times: when each step is said.
import {glide, make, part} from '../../kit.js';

export const meta = {duration: 4.2, live: true, says: true};
export const defaults = {images: [], items: ['Pick a topic', 'Film it', 'Post today']};

export const mount = make({defaults, beats: [.3, 1.1, 1.9, 2.7], draw(k, p, t) {
  const n = Math.min(4, p.items.length), h = 640 / n; return k.R(0, 0, 360, 640, k.W) + p.items.slice(0, n).map((s, i) => { const q = i ? glide(part(t, .3 + i * .8 - .15, .5)) : 1, y = i * h; return k.clip(0, y + (i ? 4 : 0) + (640 - y) * (1 - q), 360, h, k.photo(i, 0, y, 360, h, 1.06)) + k.in(t, .3 + i * .8, k.sign_(28, Math.min(486 - 66, i ? y + (n > 3 ? 40 : 66) : Math.max(100, h - 96)), 270, 66, s, {size: 27}), i); }).join('');
}});
