// The end of the video: what is ready and what to do now. A full screen.
// Props: title (two to four words), label (what it is), button (one to three words). times: when the title and the button are said.
import {glide, make, part} from '../../kit.js';

export const meta = {duration: 3.6, live: true, says: true, shot: true, person: true};
export const defaults = {title: 'It is ready', label: 'Your first reel', button: 'Save this'};

export const mount = make({defaults, beats: [.2, 1.3], options: {shot: true}, draw: {knitted(k, p, t) {
  const q = glide(part(t, 0, .7)); return k.live() + k.g({o: q}, k.jumper()) + k.stood(200, q, 418) + k.g({y: 90 * (1 - q)}, k.hem(556)) + k.in(t, .4, k.patch(14, 86, 300, 100) + k.T(162, 138, p.title, 52, k.K, {a: 'middle', fit: 268}) + k.M(162, 166, p.label, 21, k.S, {a: 'middle', fit: 268})) + k.in(t, 1.3, k.tag(162, 474, p.button, 25, {a: 'middle', f: k.G, c: k.K}), 1);
}, evening(k, p, t) {
  const q = glide(part(t, 0, .7)); return k.live() + k.stands(204, q, 418) + k.garland(t, 58, {q}) + k.in(t, .4, k.T(162, 146, p.title, 50, k.K, {a: 'middle', fit: 268}) + k.M(162, 180, p.label, 29, k.Q, {a: 'middle', fit: 268, font: k.quill})) + k.in(t, 1.3, k.tag(162, 474, p.button, 26, {a: 'middle'}), 1);
}, paper(k, p, t) {
  const q = glide(part(t, 0, .7)); return k.live() + k.stands(t, 204, q, 418) + k.g({o: q}, k.flake(44, 214, 16, 20 * t) + k.flake(320, 204, 19, -20 * t)) + k.in(t, .4, k.T(162, 138, p.title, 44, k.K, {a: 'middle', fit: 268}) + k.M(162, 172, p.label, 24, k.Q, {a: 'middle', fit: 268})) + k.in(t, 1.3, k.tag(162, 474, p.button, 25, {a: 'middle'}), 1);
}}});
