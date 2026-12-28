// The end of the video: what is ready and what to do now. A full screen.
// Props: title (two to four words), label (what it is), button (one to three words). times: when the title and the button are said.
import {glide, make, part} from '../../kit.js';

export const meta = {duration: 3.6, live: true, says: true, shot: true, person: true};
export const defaults = {title: 'It is ready', label: 'Your first reel', button: 'Save this'};

export const mount = make({defaults, beats: [.2, 1.3], options: {shot: true}, draw: {atelier(k, p, t) {
  const q = glide(part(t, 0, .7)); return k.live() + k.stands(t, 204, q, 418) + k.title(Math.max(0, t - .3), p.title, {size: k.size, y: 96}) + k.in(t, .8, k.M(30, 176, p.label, 23, k.S, {fit: 300})) + k.in(t, 1.3, k.tag(180, 486, p.button, 25, {a: 'middle', f: k.CARD, c: k.CK}), 1);
}, issue(k, p, t) {
  const q = glide(part(t, 0, .7)); return k.live() + k.g({o: q}, k.plain()) + k.title(Math.max(0, t - .2), p.title, {size: 100, y: 88}) + k.contour(k.W, 3.6, 0, ...k.stoodAt(200, q, 418)) + k.stood(200, q, 418) + k.in(t, .8, k.strip(20, 416, 200, 42, false) + k.M(32, 444, p.label, 21, k.N, {fit: 178})) + k.in(t, 1.3, k.strip(20, 458, 236, 54) + k.T(32, 498, p.button.toUpperCase(), 36, k.W, {fit: 212}), 1);
}, vitrine(k, p, t) {
  const q = glide(part(t, 0, .7)); return k.live() + k.stands(t, 204, q, 418) + k.title(Math.max(0, t - .3), p.title, {size: k.size, y: 96}) + k.in(t, .8, k.tag(180, 178, p.label, 20, {a: 'middle', f: k.CARD, c: k.CK})) + k.in(t, 1.3, k.tag(180, 486, p.button, 24, {a: 'middle'}), 1);
}}});
