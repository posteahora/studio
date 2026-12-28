// The end of the video: what is ready and what to do now. A full screen.
// Props: title (two to four words), label (what it is), button (one to three words). times: when the title and the button are said.
import {glide, make, part} from '../../kit.js';

export const meta = {duration: 3.6, live: true, says: true, shot: true, person: true};
export const defaults = {title: 'It is ready', label: 'Your first reel', button: 'Save this'};

export const mount = make({defaults, beats: [.2, 1.3], options: {shot: true}, draw: {prints(k, p, t) {
  const q = glide(part(t, 0, .7)); return k.live() + k.stands(t, 204, q, 418) + k.title(Math.max(0, t - .3), p.title, {size: 58, y: 96}) + k.in(t, .8, k.M(162, 184, p.label, 23, k.S, {a: 'middle', fit: 268})) + k.in(t, 1.3, k.tag(162, 486, p.button, 26, {a: 'middle'}), 1);
}, film(k, p, t) {
  return k.ground(t) + k.in(t, 0, k.reel(210, 344)) + k.title(t, p.title, {size: 54, y: 88}) + k.in(t, .5, k.M(28, 190, p.label, 22, k.S, {fit: 300})) + k.in(t, 1.2, k.tag(162, 482, p.button, 23, {a: 'middle'}), 1);
}, sunlit(k, p, t) {
  const q = glide(part(t, 0, .7)); return k.live() + k.stands(t, 204, q, 418) + k.title(Math.max(0, t - .3), p.title, {size: 54, y: 96}) + k.in(t, .8, k.M(162, 180, p.label, 21, k.S, {a: 'middle', fit: 268})) + k.in(t, 1.3, k.tag(162, 486, p.button, 23, {a: 'middle'}), 1);
}}});
