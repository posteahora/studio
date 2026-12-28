// The end of the video: what is ready and what to do now. A full screen.
// Props: title (two to four words), label (what it is), button (one to three words). times: when the title and the button are said.
import {glide, make, mix, part} from '../../kit.js';

export const meta = {duration: 3.6, live: true, says: true, shot: true, person: true};
export const defaults = {title: 'It is ready', label: 'Your first reel', button: 'Save this'};

export const mount = make({defaults, beats: [.2, 1.3], options: {shot: true}, draw(k, p, t) {
  const q = glide(part(t, 0, .7)); return k.R(0, 0, 360, 640, k.Q) + k.g({y: 40 * (1 - q)}, k.receipt(36, 88, 288, 404, k.G)) + k.window(mix(0, 56, q), mix(0, 106, q), mix(360, 248, q), mix(640, 214, q), q) + k.in(t, .4, k.T(56, 358, p.title, 31, k.K, {fit: 240})) + k.D([[56, 374], [304, 374]], k.K, 1.2, glide(part(t, .6, .6)), {dash: [4, 5]}) + k.in(t, .8, k.M(56, 404, p.label, 20, k.K, {fit: 240}), 1) + k.in(t, 1.3, k.R(56, 424, 248, 42, k.K) + k.T(162, 453, p.button, 24, k.G, {a: 'middle', fit: 226}), 2);
}});
