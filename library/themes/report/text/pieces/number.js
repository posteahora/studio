// One large figure with what it counts and a picture of the user's. A full screen.
// Props: value ("+38", "12 %"), label (one or two words), note (a few words). times: when the figure is said.
import {countUp, glide, make, part, range, soft} from '../../kit.js';

export const meta = {duration: 3.6, live: true, says: true};
export const defaults = {value: '+38', label: 'clients', note: 'in 30 days'};

export const mount = make({defaults, beats: [.3], draw(k, p, t) {
  const q = soft(part(t, .3, 1)), n = 12; return k.R(0, 0, 360, 640, k.K) + k.in(t, .1, k.M(28, 130, p.note, 23, k.CS, {fit: 304})) + k.in(t, .3, k.T(26, 218, countUp(p.value, q), 86, k.G, {fit: 268, ls: -.05}) + k.T(28, 268, p.label, 29, k.G, {fit: 304, weight: 500}), 1) + range(n).map(i => { const h = 40 + i * 24, e = glide(part(t, .3 + i * .05, .7)); return k.R(28 + i * 25.6, 640 - h * e, 20, h * e, i === n - 1 ? k.Q : k.blend(k.K, k.B, .32)); }).join('');
}});
