// Two sides of one thing, one above the other: before and now, theirs and yours. A full screen.
// Props: images (two), first and second {title, value}. The second is the one that wins. times: when each is said.
import {glide, make, part} from '../../kit.js';

export const meta = {duration: 4, live: true, says: true};
export const defaults = {images: [], first: {title: 'Before', value: '3 hours'}, second: {title: 'Now', value: '20 min'}};

export const mount = make({defaults, beats: [.1, 1.2], draw(k, p, t) {
  const side = (o, i) => { const x = i ? 166 : 14, q = glide(part(t, .1 + i * 1.1, .5)), f = i ? k.Y : k.blend(k.Q, k.W, .18), c = i ? k.on(k.Y) : k.on(k.Q); return q <= 0 ? '' : k.g({at: [162, 300], sy: q}, k.R(x, 96, 146, 560, f) + k.T(x + 73, 140, o.title, 26, c, {a: 'middle', fit: 114}) + k.line(x + 20, 158, x + 126, 158, c, 1.4) + k.T(x + 73, 226, o.value, 54, c, {a: 'middle', fit: 112}) + k.clip(x + 8, 256, 130, 400, k.photo(i, x + 8, 256, 130, 400))); }; return k.R(0, 0, 360, 640, k.Q) + side(p.first, 0) + side(p.second, 1);
}});
