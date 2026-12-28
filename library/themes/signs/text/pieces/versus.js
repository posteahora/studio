// Two sides of one thing, one above the other: before and now, theirs and yours. A full screen.
// Props: images (two), first and second {title, value}. The second is the one that wins. times: when each is said.
import {glide, make, mix, part} from '../../kit.js';

export const meta = {duration: 4, live: true, says: true};
export const defaults = {images: [], first: {title: 'Before', value: '3 hours'}, second: {title: 'Now', value: '20 min'}};

export const mount = make({defaults, beats: [.1, 1.2], draw(k, p, t) {
  const q = glide(part(t, 1.2, .6)), y = mix(640, 300, q); return k.photo(0, 0, 0, 360, mix(640, 298, q), 1.04) + k.R(0, y - 2, 360, 4, k.W) + k.clip(0, y + 2, 360, 640, k.photo(1, 0, 302, 360, 338, 1.04)) + k.in(t, .2, k.sign_(28, 190, 270, 78, p.first.title, {sub: p.first.value, way: 'left', f: k.W, size: 28})) + k.in(t, 1.4, k.sign_(28, 406, 270, 78, p.second.title, {sub: p.second.value, size: 28}), 1);
}});
