// Two sides of one thing, one above the other: before and now, theirs and yours. A full screen.
// Props: images (two), first and second {title, value}. The second is the one that wins. times: when each is said.
import {make} from '../../kit.js';

export const meta = {duration: 4, live: true, says: true};
export const defaults = {images: [], first: {title: 'Before', value: '3 hours'}, second: {title: 'Now', value: '20 min'}};

export const mount = make({defaults, beats: [.1, 1.2], draw(k, p, t) {
  const half = (o, i, a) => { const y = 92 + i * 258; return k.in(t, a, k.held(30, y, 300, 178, k.photo(i, 22, y - 8, 316, 194, 1.04), {i, big: true}) + k.slip(i ? 40 : 130, y + 142, 190, 92, {i: i + 1, on: i === 1, plate: i === 0}) + k.T(i ? 135 : 225, y + 178, o.title, 25, i ? k.inkOf(true) : k.CK, {a: 'middle', fit: 166}) + k.T(i ? 135 : 225, y + 218, o.value, 36, i ? k.inkOf(true) : k.CK, {a: 'middle', fit: 170}), i); }; return k.ground(t) + k.aside(half(p.first, 0, .2) + half(p.second, 1, 1.4));
}});
