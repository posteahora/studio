// One large figure with what it counts and a picture of the user's. A full screen.
// Props: images (one), value ("+38", "12 %"), label (one or two words), note (a few words). times: when the figure is said.
import {countUp, make, part, soft} from '../../kit.js';

export const meta = {duration: 3.6, live: true, says: true};
export const defaults = {images: [], value: '+38', label: 'clients', note: 'in 30 days'};

export const mount = make({defaults, beats: [.3], draw: {fog(k, p, t) {
  const q = soft(part(t, .3, .9)); return k.wood([180, 214, 132]) + k.drift(t, 420) + k.in(t, .1, k.T(180, 250, countUp(p.value, q), 104, k.G, {a: 'middle', fit: 236, ls: 0})) + k.in(t, .7, k.risen(180, 402, p.label.toUpperCase(), 40, k.K, part(t, .6, 1.1)) + k.R(150, 420, 60, 1.2, k.second) + k.M(180, 452, p.note, 25, k.S, {a: 'middle', fit: 290}), 1);
}, footage(k, p, t) {
  const q = soft(part(t, .3, .9)); return k.ground(t) + k.in(t, 0, k.held(36, 100, 288, 268, k.photo(0, 28, 92, 304, 284, 1.05), {big: true})) + k.in(t, .3, k.T(32, 476, countUp(p.value, q), 130, k.Q, {fit: 268})) + k.in(t, .6, k.T(34, 520, p.label.toUpperCase(), 40, k.K, {fit: 296}) + k.M(34, 554, p.note.toUpperCase(), 27, k.S, {fit: 296}), 1);
}, clues(k, p, t) {
  const q = soft(part(t, .3, .9)); return k.ground(t) + k.in(t, .1, k.held(44, 290, 250, 268, k.photo(0, 36, 282, 266, 284, 1.05), {i: 0, big: true, turn: -3})) + k.tie([182, 104], [169, 296], part(t, 1, .4)) + k.in(t, .3, k.note(62, 96, 242, 172, 3, 1.6) + k.T(182, 208, countUp(p.value, q), 104, k.Q, {a: 'middle', fit: 214}) + k.M(182, 242, p.note, 18, k.CS, {a: 'middle', fit: 206})) + k.in(t, .7, k.note(154, 516, 180, 52, 5, -2, k.second) + k.T(244, 552, p.label, 32, k.on(k.second), {a: 'middle', fit: 158}), 1) + k.pin(182, 104) + k.pin(300, 522) + k.tie([169, 296], [300, 522], part(t, 1.3, .5));
}}});
