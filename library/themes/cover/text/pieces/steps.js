// Two to four steps, each with a picture of the user's own. A full screen.
// Props: images (one for each step), items (one to three words each). times: when each step is said.
import {glide, make, part, range} from '../../kit.js';

export const meta = {duration: 4.2, live: true, says: true};
export const defaults = {images: [], items: ['Pick a topic', 'Film it', 'Post today']};

export const mount = make({defaults, beats: [.3, 1.1, 1.9, 2.7], draw(k, p, t) {
  const n = Math.min(4, p.items.length), at = p.items.slice(0, n).reduce((m, _, i) => t >= .3 + i * .8 ? i : m, 0), h = Math.min(84, 250 / n); return k.field() + range(n).map(i => { const q = i ? glide(part(t, .3 + i * .8, .7)) : glide(part(t, 0, .8)); return i <= at ? k.round(180, 548, 184 * q, k.photo(i, -4, 364, 368, 368)) : ''; }).join('') + p.items.slice(0, n).map((s, i) => k.in(t, .3 + i * .8, k.hoop(46, 104 + i * h + h / 2 - 8, 16, (i + 1) / n * glide(part(t, .4 + i * .8, .6))) + k.T(84, 104 + i * h + h / 2 + 3, s, 32, k.K, {fit: 246}), i)).join('');
}});
