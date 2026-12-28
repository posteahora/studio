// The title of the video with the speaker large beside it, as on a cover. A full screen.
// Props: images (one: the place behind the speaker), title (two to four words), second (the second row, may be left out). times: when the title is said.
import {glide, make, part} from '../../kit.js';

export const meta = {duration: 3.6, live: true, opens: true, says: true, shot: true, person: true};
export const defaults = {images: [], title: 'Three mistakes', second: 'in every sale'};

export const mount = make({defaults, beats: [.3], options: {shot: true}, draw: {glass(k, p, t) {
  const q = glide(part(t, .1, .7)); return k.behind(k.live()) + k.g({y: 30 * (1 - q), o: q}, k.pane(24, 376, 312, 112, 28) + k.T(48, 424, p.title, 34, k.K, {fit: 264}) + k.T(48, 463, p.second, 30, k.K, {fit: 264}));
}, lock(k, p, t) {
  const q = glide(part(t, 0, .7)); return k.behind(k.blur(k.live(0, 108, 1.34), 3) + k.R(0, 0, 360, 640, k.G, 0, .28)) + k.in(t, .1, k.T(180, 156, p.title, 56, k.K, {a: 'middle', fit: 304}) + k.T(180, 206, p.second, 44, k.K, {a: 'middle', fit: 300})) + k.stood(184, q);
}, settings(k, p, t) {
  const b = k.stage(t, {share: .6}); return b.m + k.in(t, .3, k.T(38, 146, p.title, 38, k.K, {fit: 268})) + k.in(t, .5, k.T(38, 192, p.second, 38, k.Q, {fit: 268}), 1) + k.toggle(276, 206, glide(part(t, .9, .4)));
}}});
