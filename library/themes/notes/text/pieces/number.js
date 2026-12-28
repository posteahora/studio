// One large figure with what it counts and a picture of the user's. A full screen.
// Props: images (one), value ("+38", "12 %"), label (one or two words), note (a few words). times: when the figure is said.
import {MID, WIDE, X, countUp, glide, make, part, range, soft} from '../../kit.js';

export const meta = {duration: 3.6, live: true, says: true};
export const defaults = {images: [], value: '+38', label: 'clients', note: 'in 30 days'};

export const mount = make({defaults, beats: [.3], draw(k, p, t) {
  const q = soft(part(t, .3, .8)), w = Math.min(214, k.wide(p.value, 104)), x = MID; return k.ground() + k.in(t, .2, k.T(x, 254, countUp(p.value, q), 104, k.K, {a: 'middle', fit: 214})) + k.D(range(46).map(i => { const a = -.5 - i / 45 * 6.9, r = 1 + i * .0016; return [x + Math.cos(a) * (w / 2 + 34) * r, 220 + Math.sin(a) * 84 * r]; }), k.Q, 3.2, glide(part(t, .9, .8)), {cap: 'round'}) + k.in(t, .5, k.hi(X, 366, Math.min(260, k.wide(p.label, 36)), 36, glide(part(t, 1.2, .5))) + k.T(X, 366, p.label, 36, k.K, {fit: WIDE}) + k.M(X, 410, p.note, 27, k.Q, {fit: WIDE}), 1) + k.in(t, .9, k.taped(30, 446, 262, 220, k.clip(40, 456, 242, 220, k.photo(0, 40, 456, 242, 220))), 2);
}});
