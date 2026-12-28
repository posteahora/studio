// One large figure with what it counts and a picture of the user's. A full screen.
// Props: images (one), value ("+38", "12 %"), label (one or two words), note (a few words). times: when the figure is said.
import {countUp, make, part, soft} from '../../kit.js';

export const meta = {duration: 3.6, live: true, says: true};
export const defaults = {images: [], value: '+38', label: 'clients', note: 'in 30 days'};

export const mount = make({defaults, beats: [.3], draw(k, p, t) {
  const q = soft(part(t, .3, .9)); return k.ground(t) + k.in(t, 0, k.held(34, 330, 292, 280, k.photo(0, 26, 322, 308, 296, 1.05), {i: 0, big: true})) + k.in(t, .2, k.slip(38, 98, 284, 150, {i: 4, plate: true}) + k.T(180, 218, countUp(p.value, q), 118, k.CK, {a: 'middle', fit: 250})) + k.in(t, .7, k.slip(70, 242, 220, 64, {i: 3, on: true}) + k.T(180, 272, p.label, 27, k.inkOf(true), {a: 'middle', fit: 196}) + k.M(180, 295, p.note, 19, k.inkOf(true), {a: 'middle', fit: 196}), 1);
}});
