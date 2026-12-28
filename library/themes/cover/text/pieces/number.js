// One large figure with what it counts and a picture of the user's. A full screen.
// Props: value ("+38", "12 %"), label (one or two words), note (a few words). times: when the figure is said.
import {clamp, countUp, glide, make, part, soft} from '../../kit.js';

export const meta = {duration: 3.6, live: true, says: true};
export const defaults = {value: '+38', label: 'clients', note: 'in 30 days'};

export const mount = make({defaults, beats: [.3], draw(k, p, t) {
  const m = String(p.value).match(/(\d+(?:[.,]\d+)?)\s*(%|(?:de|of|из)\s*(\d+))/i), share = m ? clamp(parseFloat(m[1].replace(',', '.')) / (m[3] ? Number(m[3]) : 100)) : 1, q = glide(part(t, .3, 1.1)); return k.field() + k.in(t, .1, k.T(28, 166, countUp(p.value, soft(part(t, .3, .9))), 80, k.K, {fit: 268, ls: -.035})) + k.in(t, .4, k.M(30, 208, p.label, 30, k.S, {fit: 266}) + k.M(30, 242, p.note, 26, k.S, {fit: 266}), 1) + (m ? k.O(162, 448, 164, k.L) + k.slice(162, 448, 164, 0, share * q, k.Q) : k.O(162, 480, 176 * q, k.Q));
}});
