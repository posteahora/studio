// Two to four steps, each with a picture of the user's own. A full screen.
// Props: images (one for each step), items (one to three words each). times: when each step is said.
import {WIDE, X, glide, make, part} from '../../kit.js';

export const meta = {duration: 4.2, live: true, says: true};
export const defaults = {images: [], items: ['Pick a topic', 'Film it', 'Post today']};

export const mount = make({defaults, beats: [.3, 1.1, 1.9, 2.7], draw(k, p, t) {
  const n = Math.min(4, p.items.length), h = Math.min(118, 384 / n); return k.ground() + p.items.slice(0, n).map((s, i) => { const y = 104 + i * h, last = i === n - 1; return k.row(X, y, WIDE, h - 6, {n: i + 1, q: glide(part(t, .3 + i * .8, .5)), head: ''}).replace(/^/, t >= .3 + i * .8 ? '' : '').slice(t >= .3 + i * .8 ? 0 : 1e9) + k.in(t, .3 + i * .8, (last ? k.hi(X + 50, y + h / 2 + 7, Math.min(112, k.wide(s, 28)), 28, glide(part(t, .7 + i * .8, .4))) : '') + k.head(X + 50, y + h / 2 + 7 - (k.wrap(s, 28, 116, 2).rows.length - 1) * 15, s, 28, k.K, {room: 116}) + k.taped(200, y + 6, 96, h - 18, k.clip(206, y + 12, 84, h - 30, k.photo(i, 206, y + 12, 84, h - 30)), i % 2 ? 1.6 : -1.6), i); }).join('');
}});
