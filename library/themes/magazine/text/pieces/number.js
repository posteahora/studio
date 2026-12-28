// One large figure with what it counts and a picture of the user's. A full screen.
// Props: images (one), value ("+38", "12 %"), label (one or two words), note (a few words). times: when the figure is said.
import {countUp, make, part, soft} from '../../kit.js';

export const meta = {duration: 3.6, live: true, says: true};
export const defaults = {images: [], value: '+38', label: 'clients', note: 'in 30 days'};

export const mount = make({defaults, beats: [.3], draw(k, p, t) {
  const q = soft(part(t, .3, .9)); return k.R(0, 0, 360, 640, k.Q) + k.shown(t, .1, 0, 0, 386, 360, 254) + k.in(t, .2, k.T(24, 232, countUp(p.value, q), 142, k.on(k.Q), {fit: 262, ls: -.05})) + k.in(t, .6, k.T(28, 296, p.label, 38, k.on(k.Q), {fit: 268}) + k.M(28, 334, p.note, 28, k.on(k.Q), {fit: 268}), 1);
}});
