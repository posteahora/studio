// One large figure with what it counts and a picture of the user's. A full screen.
// Props: images (one), value ("+38", "12 %"), label (one or two words), note (a few words). times: when the figure is said.
import {countUp, make, part, soft} from '../../kit.js';

export const meta = {duration: 3.6, live: true, says: true};
export const defaults = {images: [], value: '+38', label: 'clients', note: 'in 30 days'};

export const mount = make({defaults, beats: [.3], draw: {prints(k, p, t) {
  const q = soft(part(t, .3, .9)); return k.ground(t) + k.in(t, 0, k.instant(52, 214, 256, 340, k.photo(0, 50, 210, 260, 300, 1.05), {i: 0, turn: -3, big: true}) + k.g({at: [180, 384], turn: -3}, k.M(162, 540, p.note, 21, k.CS, {a: 'middle', fit: 220}))) + k.in(t, .3, k.T(162, 172, countUp(p.value, q), 112, k.Q, {a: 'middle', fit: 268})) + k.in(t, .7, k.g({at: [180, 210], turn: 2}, k.tape(180, 208, k.wide(p.label, 38) + 48, 44, 0, k.second, .95) + k.T(162, 220, p.label, 38, k.on(k.second), {a: 'middle', fit: 240})), 1);
}, film(k, p, t) {
  const q = soft(part(t, .3, .9)); return k.ground(t) + k.in(t, 0, k.T(28, 214, countUp(p.value, q), 128, k.Q, {fit: 268})) + k.in(t, .4, k.T(28, 256, p.label, 36, k.K, {fit: 268}) + k.M(28, 284, p.note, 19, k.S, {fit: 268})) + k.g({x: -30 * soft(part(t, 0, 4))}, k.strip(312, 240, 0, 40));
}, sunlit(k, p, t) {
  const q = soft(part(t, .3, .9)); return k.ground(t) + k.in(t, 0, k.held(70, 276, 220, 296, k.photo(0, 60, 266, 240, 316, 1.05), {i: 0, big: true})) + k.in(t, .3, k.T(162, 188, countUp(p.value, q), 116, k.K, {a: 'middle', fit: 268})) + k.in(t, .7, k.T(162, 226, p.label, 32, k.Q, {a: 'middle', fit: 268}) + k.M(162, 252, p.note, 18, k.S, {a: 'middle', fit: 268}), 1);
}}});
