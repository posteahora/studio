// One large figure with what it counts and a picture of the user's. A full screen.
// Props: images (one), value ("+38", "12 %"), label (one or two words), note (a few words). times: when the figure is said.
import {countUp, glide, make, part, soft} from '../../kit.js';

export const meta = {duration: 3.6, live: true, says: true};
export const defaults = {images: [], value: '+38', label: 'clients', note: 'in 30 days'};

export const mount = make({defaults, beats: [.3], draw(k, p, t) {
  const q = soft(part(t, .3, .9)); return k.R(0, 0, 360, 640, k.B) + k.lab(14, 88, 300, 416) + k.in(t, .1, k.T(162, 146, p.note, 27, k.K, {a: 'middle', fit: 264})) + k.rule(48, 164, 264, glide(part(t, .2, .6))) + k.in(t, .3, k.T(162, 312, countUp(p.value, q), 128, k.Q, {a: 'middle', fit: 250, weight: 700}) + k.M(162, 360, p.label, 34, k.K, {a: 'middle', fit: 264}), 1) + k.clip(22, 386, 280, 110 * glide(part(t, .7, .6)), k.photo(0, 22, 386, 280, 110)) + k.shown(t, .3, 1, 0, 524, 360, 116);
}});
