// The title of the video with the speaker large beside it, as on a cover. A full screen.
// Props: title (two to four words), second (the second row, may be left out). times: when the title is said.
import {glide, make, part} from '../../kit.js';

export const meta = {duration: 3.6, live: true, opens: true, says: true, shot: true, person: true};
export const defaults = {title: 'Three mistakes', second: 'in every sale'};

export const mount = make({defaults, beats: [.3], options: {shot: true}, draw: {knitted(k, p, t) {
  const q = glide(part(t, 0, .7)); return k.live() + k.g({o: q}, k.jumper()) + k.stood(206, q, 470) + k.g({y: 90 * (1 - q)}, k.hem(556)) + k.in(t, .3, k.patch(20, 86, 320, 112) + k.T(180, 134, p.title, 46, k.K, {a: 'middle', fit: 284})) + k.in(t, .5, k.T(180, 176, p.second, 46, k.Q, {a: 'middle', fit: 284}), 1);
}, evening(k, p, t) {
  const q = glide(part(t, 0, .7)); return k.live() + k.stands(210, q) + k.garland(t, 52, {q}) + k.in(t, .3, k.T(180, 142, p.title, 48, k.K, {a: 'middle', fit: 304})) + k.in(t, .5, k.T(180, 188, p.second, 46, k.Q, {a: 'middle', fit: 304}), 1);
}, paper(k, p, t) {
  const q = glide(part(t, 0, .7)); return k.live() + k.stands(t, 212, q) + k.in(t, .3, k.T(180, 136, p.title, 43, k.K, {a: 'middle', fit: 308})) + k.in(t, .5, k.T(180, 184, p.second, 43, k.Q, {a: 'middle', fit: 308}), 1);
}}});
