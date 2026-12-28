// The end of the video: what is ready and what to do now. A full screen.
// Props: title (two to four words), label (what it is), button (one to three words). times: when the title and the button are said.
import {glide, make, part} from '../../kit.js';

export const meta = {duration: 3.6, live: true, says: true, shot: true, person: true};
export const defaults = {title: 'It is ready', label: 'Your first reel', button: 'Save this'};

export const mount = make({defaults, beats: [.2, 1.3], options: {shot: true}, draw: {front(k, p, t) {
  return k.ground(t) + k.in(t, 0, k.plain(130, 250, 208, 322, k.window(130, 250, 208, 322, 1)) + k.columns(252, 40, 22, 96)) + k.title(t, p.title, {size: 58, y: 100}) + k.in(t, .5, k.M(22, 222, p.label, 26, k.S, {fit: 316})) + k.in(t, 1.2, k.tag(234, 490, p.button, 26, {a: 'middle'}), 1);
}, dots(k, p, t) {
  const q = glide(part(t, 0, .7)); return k.live() + k.stands(t, 204, q, 418) + k.title(Math.max(0, t - .3), p.title, {size: 72, y: 96}) + k.in(t, .8, k.tag(162, 194, p.label, 20, {a: 'middle', f: k.W, c: k.N})) + k.in(t, 1.3, k.tag(162, 486, p.button, 26, {a: 'middle'}), 1);
}, cuttings(k, p, t) {
  const q = glide(part(t, 0, .7)); return k.live() + k.stands(t, 204, q, 418) + k.title(Math.max(0, t - .3), p.title, {size: 38, y: 96}) + k.in(t, .8, k.tag(162, 194, p.label, 20, {a: 'middle', f: k.second, c: k.on(k.second)})) + k.in(t, 1.3, k.tag(162, 486, p.button, 25, {a: 'middle'}), 1);
}}});
