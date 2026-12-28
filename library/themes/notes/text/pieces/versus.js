// Two sides of one thing, one above the other: before and now, theirs and yours. A full screen.
// Props: images (two), first and second {title, value}. The second is the one that wins. times: when each is said.
import {glide, make, part} from '../../kit.js';

export const meta = {duration: 4, live: true, says: true};
export const defaults = {images: [], first: {title: 'Before', value: '3 hours'}, second: {title: 'Now', value: '20 min'}};

export const mount = make({defaults, beats: [.1, 1.2], draw(k, p, t) {
  const side = (o, i, x) => k.in(t, .1 + i * 1.1, k.T(x, 148, o.title, 32, k.K, {a: 'middle', fit: 146}) + (i ? k.hi(x - Math.min(140, k.wide(o.value, 34)) / 2, 236, Math.min(140, k.wide(o.value, 34)), 34, glide(part(t, 1.6, .5))) : '') + k.T(x, 236, o.value, 34, i ? k.K : k.S, {a: 'middle', fit: 144}) + k.taped(x - 72, 276, 144, 160, k.clip(x - 64, 284, 128, 134, k.photo(i, x - 64, 284, 128, 134)), i ? 1.3 : -1.5), i); return k.squares(false) + k.rule(22, 172, 316, glide(part(t, 0, .6)), k.Q) + k.D([[180, 108], [178, 260], [181, 500]], k.Q, 3, glide(part(t, .3, .7)), {cap: 'round'}) + side(p.first, 0, 94) + side(p.second, 1, 266) + k.cross(94, 478, 44, part(t, .9, .5)) + k.tick(264, 478, 44, part(t, 2, .5));
}});
