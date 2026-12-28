// Two to four steps, each with a picture of the user's own. A full screen.
// Props: images (one for each step), items (one to three words each). times: when each step is said.
import {glide, make, part} from '../../kit.js';

export const meta = {duration: 4.2, live: true, says: true};
export const defaults = {images: [], items: ['Pick a topic', 'Film it', 'Post today']};

export const mount = make({defaults, beats: [.3, 1.1, 1.9, 2.7], draw(k, p, t) {
  const n = Math.min(4, p.items.length), h = Math.min(118, 384 / n); return k.ground() + p.items.slice(0, n).map((s, i) => { const y = 104 + i * h, last = i === n - 1; return k.row(76, y, 250, h - 6, {n: i + 1, q: glide(part(t, .3 + i * .8, .5)), head: ''}).replace(/^/, t >= .3 + i * .8 ? '' : '').slice(t >= .3 + i * .8 ? 0 : 1e9) + k.in(t, .3 + i * .8, (last ? k.hi(78, y + h / 2 + 7, Math.min(140, k.wide(s, 28)), 28, glide(part(t, .7 + i * .8, .4))) : '') + k.head(78, y + h / 2 + 7 - (k.wrap(s, 28, 148, 2).rows.length - 1) * 15, s, 28, k.K, {room: 148}) + k.taped(240, y + 6, 104, h - 18, k.clip(246, y + 12, 92, h - 30, k.photo(i, 246, y + 12, 92, h - 30)), i % 2 ? 1.6 : -1.6), i); }).join('');
}});
