// One large figure with what it counts and a picture of the user's. A full screen.
// Props: value ("+38", "12 %"), label (one or two words), note (a few words). times: when the figure is said.
import {countUp, make, part, range, soft} from '../../kit.js';

export const meta = {duration: 3.6, live: true, says: true};
export const defaults = {value: '+38', label: 'clients', note: 'in 30 days'};

export const mount = make({defaults, beats: [.3], draw(k, p, t) {
  const q = soft(part(t, .3, .9)), ink = k.on(k.Q), n = 21, done = Math.round(n * .55); return k.R(0, 0, 360, 640, k.Q) + k.in(t, .2, k.T(26, 202, countUp(p.value, q), 96, ink, {fit: 268, ls: -.05}) + k.T(28, 252, p.label, 32, ink, {fit: 304})) + k.in(t, .5, k.M(28, 284, p.note, 23, ink, {fit: 304}), 1) + range(35).map(i => { const x = 28 + i % 7 * 44, y = 318 + (i / 7 | 0) * 62, lit = i * 7 % 5 < 2 && i < 30, e = part(t, .6 + i * .04, .3); return k.R(x, y, 38, 54, lit && e > 0 ? ink : k.W, 9) + (lit && e > 0 ? k.D([[x + 10, y + 28], [x + 17, y + 36], [x + 29, y + 19]], k.Q, 3.2, e, {cap: 'round'}) : ''); }).join('');
}});
