// Two sides of one thing, one above the other: before and now, theirs and yours. A full screen.
// Props: images (two), first and second {title, value}. The second is the one that wins. times: when each is said.
import {make} from '../../kit.js';

export const meta = {duration: 4, live: true, says: true};
export const defaults = {images: [], first: {title: 'Before', value: '3 hours'}, second: {title: 'Now', value: '20 min'}};

export const mount = make({defaults, beats: [.1, 1.2], draw(k, p, t) {
  const half = (o, i, a) => { const x = i ? 184 : 14, y = i ? 244 : 92; return k.in(t, a, k.held(x, y, 162, 232, k.photo(i, x - 8, y - 8, 178, 248, 1.04), {i: i + 2, big: false}) + k.slip(x + (i ? -18 : 6), y + 204, 172, 96, {i: i + 1, on: i === 1}) + k.T(x + (i ? 68 : 92), y + 240, o.title, 25, k.inkOf(i === 1), {a: 'middle', fit: 148}) + k.T(x + (i ? 68 : 92), y + 280, o.value, 34, k.inkOf(i === 1), {a: 'middle', fit: 152}), i); }; return k.ground(t) + k.aside(half(p.first, 0, .2) + half(p.second, 1, 1.3));
}});
