// The end of the video: what is ready and what to do now. A full screen.
// Props: title (two to four words), label (what it is), button (one to three words). times: when the title and the button are said.
import {glide, make, mix, part} from '../../kit.js';

export const meta = {duration: 3.6, live: true, says: true, shot: true, person: true};
export const defaults = {title: 'It is ready', label: 'Your first reel', button: 'Save this'};

export const mount = make({defaults, beats: [.2, 1.3], options: {shot: true}, draw(k, p, t) {
  const q = glide(part(t, 0, .7)); return k.R(0, 0, 360, 640, k.G) + k.R(20, 84, 320, 306, k.Q) + k.window(mix(0, 28, q), mix(0, 92, q), mix(360, 304, q), mix(640, 290, q), 1) + k.in(t, .4, k.T(180, 437, p.title, 41, k.on(k.G), {a: 'middle', fit: 312, weight: 700}) + k.M(180, 465, p.label, 22, k.on(k.G), {a: 'middle', fit: 304})) + k.in(t, 1.3, k.R(20, 482, 320, 62, k.Q) + k.T(180, 523, p.button, 28, k.on(k.Q), {a: 'middle', fit: 280}), 1);
}});
