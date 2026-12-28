// Two sides of one thing, one above the other: before and now, theirs and yours. A full screen.
// Props: images (two), first and second {title, value}. The second is the one that wins. times: when each is said.
import {glide, make, part} from '../../kit.js';

export const meta = {duration: 4, live: true, says: true};
export const defaults = {images: [], first: {title: 'Before', value: '3 hours'}, second: {title: 'Now', value: '20 min'}};

export const mount = make({defaults, beats: [.1, 1.2], draw(k, p, t) {
  const side = (o, i, x) => k.in(t, .1 + i * 1.1, k.T(x, 148, o.title, 32, k.K, {a: 'middle', fit: 126}) + (i ? k.hi(x - Math.min(124, k.wide(o.value, 34)) / 2, 236, Math.min(124, k.wide(o.value, 34)), 34, glide(part(t, 1.6, .5))) : '') + k.T(x, 236, o.value, 34, i ? k.K : k.S, {a: 'middle', fit: 126}) + k.taped(x - 66, 276, 132, 200, k.clip(x - 58, 284, 116, 174, k.photo(i, x - 58, 284, 116, 174)), i ? 1.3 : -1.5), i); return k.squares(false) + k.rule(22, 172, 280, glide(part(t, 0, .6)), k.Q) + k.D([[162, 108], [160, 260], [163, 500]], k.Q, 3, glide(part(t, .3, .7)), {cap: 'round'}) + side(p.first, 0, 90) + side(p.second, 1, 234) + k.cross(90, 478, 40, part(t, .9, .5)) + k.tick(232, 478, 40, part(t, 2, .5));
}});
