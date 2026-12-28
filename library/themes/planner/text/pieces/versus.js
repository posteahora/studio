// Two sides of one thing, one above the other: before and now, theirs and yours. A full screen.
// Props: images (two), first and second {title, value}. The second is the one that wins. times: when each is said.
import {glide, make, part} from '../../kit.js';

export const meta = {duration: 4, live: true, says: true};
export const defaults = {images: [], first: {title: 'Before', value: '3 hours'}, second: {title: 'Now', value: '20 min'}};

export const mount = make({defaults, beats: [.1, 1.2], draw(k, p, t) {
  const side = (o, i) => { const x = i ? 186 : 20, q = glide(part(t, .1 + i * 1.1, .6)); return k.g({y: 40 * (1 - q), o: q}, k.R(x, 96, 154, 580, k.W, 14) + k.M(x + 77, 134, o.title, 23, k.S, {a: 'middle', fit: 134}) + k.R(x + 12, 152, 130, 62, i ? k.A : k.coral, 10) + k.T(x + 77, 193, o.value, 31, k.on(i ? k.A : k.coral), {a: 'middle', fit: 118}) + k.clip(x + 12, 226, 130, 430, k.photo(i, x + 12, 226, 130, 430), 10)); }; return k.R(0, 0, 360, 640, k.G) + side(p.first, 0) + side(p.second, 1);
}});
