// One large figure with what it counts and a picture of the user's. A full screen.
// Props: images (one), value ("+38", "12 %"), label (one or two words), note (a few words). times: when the figure is said.
import {countUp, make, part, soft} from '../../kit.js';

export const meta = {duration: 3.6, live: true, says: true};
export const defaults = {images: [], value: '+38', label: 'clients', note: 'in 30 days'};

export const mount = make({defaults, beats: [.3], draw(k, p, t) {
  const q = soft(part(t, .3, .8)); return k.photo(0, 0, 0, 360, 640, 1.1 - .1 * soft(part(t, 0, 3.4))) + k.in(t, .1, k.R(20, 96, 320, 262, k.G) + k.T(38, 250, countUp(p.value, q), 142, k.K, {fit: 262, ls: -.05}) + k.R(38, 276, 284, 3, k.K) + k.T(38, 312, p.label, 31, k.K, {fit: 284}) + k.M(38, 341, p.note, 22, k.K, {fit: 284}));
}});
