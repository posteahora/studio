// One large figure with what it counts and a picture of the user's. A full screen.
// Props: images (one), value ("+38", "12 %"), label (one or two words), note (a few words). times: when the figure is said.
import {countUp, glide, make, part, range, soft} from '../../kit.js';

export const meta = {duration: 3.6, live: true, says: true};
export const defaults = {images: [], value: '+38', label: 'clients', note: 'in 30 days'};

export const mount = make({defaults, beats: [.3], draw: {glass(k, p, t) {
  const q = soft(part(t, .3, 1)), m = String(p.value).match(/(\d+(?:[.,]\d+)?)\s*%/), share = m ? parseFloat(m[1].replace(',', '.')) / 100 : .78; return k.behind(k.photo(0, 0, 0, 360, 640, 1.08 - .08 * soft(part(t, 0, 3.4)))) + k.in(t, .05, k.pane(44, 128, 272, 272, 54) + k.dial(180, 264, 104, share * q, 17, '#FFFFFF4D', '#FFFFFF') + k.T(180, 284, countUp(p.value, q), 62, k.K, {a: 'middle', fit: 158}) + k.M(180, 316, p.label, 21, k.K, {a: 'middle', fit: 150})) + k.in(t, .7, k.pane(44, 414, 272, 60, 30) + k.M(180, 451, p.note, 21, k.K, {a: 'middle', fit: 236}), 1);
}, lock(k, p, t) {
  const q = soft(part(t, .3, 1)); return k.full(0, t) + k.in(t, .1, k.pane(24, 96, 312, 226, 24) + k.M(46, 134, p.note, 20, k.K, {fit: 268}) + k.T(44, 214, countUp(p.value, q), 72, k.K, {fit: 268}) + range(7).map(i => { const h = [34, 46, 40, 56, 62, 72, 80][i] * glide(part(t, .4 + i * .07, .6)); return k.R(46 + i * 40, 304 - h, 28, h, '#FFFFFF', 7, i > 3 ? 1 : .45); }).join('')) + k.in(t, .6, k.pane(24, 334, 150, 152, 24) + k.dial(99, 398, 36, .72 * q, 9, '#FFFFFF4D', '#FFFFFF') + k.M(99, 466, p.label, 18, k.K, {a: 'middle', fit: 130}), 1) + k.in(t, .8, k.clip(186, 334, 150, 152, k.photo(0, 186, 334, 150, 152), 24), 2) + k.dock(t);
}, settings(k, p, t) {
  const q = soft(part(t, .3, 1)); return k.R(0, 0, 360, 640, k.G) + k.in(t, .05, k.group(20, 92, 320, 396) + k.M(40, 130, p.label, 22, k.S, {fit: 280}) + k.T(38, 204, countUp(p.value, q), 70, k.K, {fit: 268}) + k.M(40, 236, p.note, 20, k.second, {fit: 280, weight: 600})) + range(7).map(i => { const h = [62, 70, 86, 104, 140, 132, 158][i] * glide(part(t, .4 + i * .07, .7)); return k.R(40 + i * 41, 462 - h, 30, h, i > 3 ? k.Q : k.B, 7); }).join('') + k.R(38, 462, 284, 1.4, k.L) + k.clip(20, 508, 320, 200, k.shown(t, .3, 0, 20, 508, 320, 150), 20);
}}});
