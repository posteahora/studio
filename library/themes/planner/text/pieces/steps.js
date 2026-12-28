// Two to four steps, each with a picture of the user's own. A full screen.
// Props: images (one for each step), items (one to three words each). times: when each step is said.
import {glide, make, part} from '../../kit.js';

export const meta = {duration: 4.2, live: true, says: true};
export const defaults = {images: [], items: ['Pick a topic', 'Film it', 'Post today']};

export const mount = make({defaults, beats: [.3, 1.1, 1.9, 2.7], draw(k, p, t) {
  const n = Math.min(4, p.items.length), h = n > 3 ? 104 : 132, top = 122, tabs = [36, 130, 224, 82], f = [k.Q, k.A, k.green, k.coral]; return k.R(0, 0, 360, 640, k.W) + p.items.slice(0, n).map((s, i) => { const q = glide(part(t, .3 + i * .8, .6)), y = top + i * h + 420 * (1 - q); return q <= 0 ? '' : k.tab(20, y, 320, 560, f[i], tabs[i], 72, i + 1) + k.head(44, y + 50 - (k.wrap(s, 34, 150, 2).rows.length > 1 ? 8 : -8), s, 32, k.on(f[i]), {room: 156}) + k.clip(212, y + 18, 112, h - 44, k.photo(i, 212, y + 18, 112, h - 44), 9); }).join('');
}});
