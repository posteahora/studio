// The end of the video: what is ready and what to do now. A full screen.
// Props: title (two to four words), label (what it is), button (one to three words). times: when the title and the button are said.
import {glide, make, part} from '../../kit.js';

export const meta = {duration: 3.6, live: true, says: true, shot: true, person: true};
export const defaults = {title: 'It is ready', label: 'Your first reel', button: 'Save this'};

export const mount = make({defaults, beats: [.2, 1.3], options: {shot: true}, draw: {panel(k, p, t) {
  const q = glide(part(t, 0, .7)); return k.ground(t) + k.g({o: q}, k.card(14, 92, 300, 286)) + (q < 1 ? k.window(20 * q, 92 * q, 360 - 40 * q, 640 - 354 * q, q) : k.clip(14, 92, 300, 286, k.window(14, 92, 300, 286, 1), 16)) + k.in(t, .7, k.card(14, 392, 300, 94) + k.T(38, 434, p.title, 27, k.K, {fit: 200, weight: 500}) + k.M(38, 462, p.label, 19, k.S, {fit: 200})) + k.pop(t, 1.3, 294, 439, k.R(258, 414, 66, 50, k.Q, 25) + k.sign('save', 291, 439, 25, k.on(k.Q)));
}, nightlight(k, p, t) {
  const q = glide(part(t, 0, .8)); return k.cabin() + k.beam(0, 206, 360, q) + k.stood(216, q, 418) + k.in(t, .4, k.T(162, 142, p.title, 42, k.K, {a: 'middle', fit: 268}) + k.M(162, 176, p.label, 24, k.S, {a: 'middle', fit: 268})) + k.plate(t, {h: 58, a: 1.3}, b => k.T(162, b.y + 40, p.button, 31, k.CK, {a: 'middle', fit: 268}));
}, showroom(k, p, t) {
  const q = glide(part(t, 0, .7)); return k.live() + k.stands(214, q, 418) + k.in(t, .3, k.T(162, 142, p.title, 38, k.K, {a: 'middle', fit: 268}) + k.M(162, 176, p.label, 23, k.S, {a: 'middle', fit: 268})) + k.g({o: glide(part(t, 1, .5))}, k.foot(400)) + k.in(t, 1.3, k.button(60, 444, 240, p.button), 1);
}}});
