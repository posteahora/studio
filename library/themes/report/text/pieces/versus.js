// Two sides of one thing, one above the other: before and now, theirs and yours. A full screen.
// Props: images (two), first and second {title, value}. The second is the one that wins. times: when each is said.
import {glide, make, part} from '../../kit.js';

export const meta = {duration: 4, live: true, says: true};
export const defaults = {images: [], first: {title: 'Before', value: '3 hours'}, second: {title: 'Now', value: '20 min'}};

export const mount = make({defaults, beats: [.1, 1.2], draw(k, p, t) {
  const num = s => parseFloat(String(s).replace(',', '.')) || 0, a = [p.first, p.second], side = (o, i) => { const x = i ? 176 : 28, q = glide(part(t, .1 + i * 1.1, .8)); return k.in(t, .1 + i * 1.1, k.T(x, 134, o.title, 27, k.K, {fit: 120, weight: 500}) + k.T(x, 192, o.value, 44, k.K, {fit: 120}), i) + k.clip(x, 226 + 414 * (1 - q), 122, 414 * q, k.photo(i, x, 226, 122, 414)) + k.R(x, 220, 122 * q, 6, i ? k.Q : k.B); }; return k.R(0, 0, 360, 640, k.G) + k.line(163, 108, 163, 640, k.K, 1.2, glide(part(t, 0, .7))) + side(p.first, 0) + side(p.second, 1);
}});
