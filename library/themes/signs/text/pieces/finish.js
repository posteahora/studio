// The end of the video: what is ready and what to do now. A full screen.
// Props: title (two to four words), label (what it is), button (one to three words). times: when the title and the button are said.
import {make} from '../../kit.js';

export const meta = {duration: 3.6, live: true, says: true, shot: true, person: true};
export const defaults = {title: 'It is ready', label: 'Your first reel', button: 'Save this'};

export const mount = make({defaults, beats: [.2, 1.3], options: {shot: true}, draw(k, p, t) {
  const b = k.live(); return b + k.in(t, .1, k.sign_(22, 388, 280, 98, p.title, {sub: p.label, way: 'right', size: 31})) + k.in(t, 1.3, k.R(22, 490, 280, 52, k.N) + k.T(162, 525, p.button, 26, k.G, {a: 'middle', fit: 268}), 1);
}});
