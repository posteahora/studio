// The end of the video: what is ready and what to do now. A full screen.
// Props: title (two to four words), label (what it is), button (one to three words). times: when the title and the button are said.
import {glide, make, mix, part} from '../../kit.js';

export const meta = {duration: 3.6, live: true, says: true, shot: true, person: true};
export const defaults = {title: 'It is ready', label: 'Your first reel', button: 'Save this'};

export const mount = make({defaults, beats: [.2, 1.3], options: {shot: true}, draw(k, p, t) {
  const q = glide(part(t, 0, .7)); return k.R(0, 0, 360, 640, k.green) + k.g({y: 60 * (1 - q)}, k.tab(22, 122, 280, 560, k.W, 50, 86, '')) + k.window(mix(0, 44, q), mix(0, 138, q), mix(360, 272, q), mix(640, 210, q), q) + k.in(t, .4, k.head(44, 388, p.title, 32, k.K, {room: 252, most: 1}) + k.M(44, 416, p.label, 21, k.S, {fit: 252})) + k.in(t, 1.3, k.R(32, 434, 260, 50, k.K, 12) + k.T(162, 467, p.button, 25, k.on(k.K), {a: 'middle', fit: 240}), 1);
}});
