// Two sides of one thing, one above the other: before and now, theirs and yours. A full screen.
// Props: images (two), first and second {title, value}. The second is the one that wins. times: when each is said.
import {glide, make, part} from '../../kit.js';

export const meta = {duration: 4, live: true, says: true};
export const defaults = {images: [], first: {title: 'Before', value: '3 hours'}, second: {title: 'Now', value: '20 min'}};

export const mount = make({defaults, beats: [.1, 1.2], draw(k, p, t) {
  const half = (i, o) => { const x = i * 162, w = i ? 198 : 162, q = glide(part(t, .1 + i * 1.1, .7)); return k.clip(x, 232 + 408 * (1 - q), w, 408 * q, k.photo(i, x, 232, w, 408, 1.08 - .08 * q)) + k.in(t, .2 + i * 1.1, k.M(x + 24, 134, o.title, 27, k.S, {fit: 112}) + k.T(x + 24, 178, o.value, 40, k.K, {fit: 112}) + (i ? k.R(x + 24, 200, 44, 5, k.Q) : ''), i); }; return k.R(0, 0, 360, 640, k.G) + k.line(162, 104, 162, 640, k.L, 1.4, glide(part(t, 0, .6))) + half(0, p.first) + half(1, p.second);
}});
