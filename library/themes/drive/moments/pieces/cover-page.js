// The title of the video with the speaker large beside it, as on a cover. A full screen.
// Props: title (two to four words), second (the second row, may be left out). times: when the title is said.
import {glide, make, part} from '../../kit.js';

export const meta = {duration: 3.6, live: true, opens: true, says: true, shot: true, person: true};
export const defaults = {title: 'Three mistakes', second: 'in every sale'};

export const mount = make({defaults, beats: [.3], options: {shot: true}, draw: {panel(k, p, t) {
  const b = k.stage(t, {share: .62}); return b.m + k.in(t, .3, k.T(40, 146, p.title, 42, k.K, {fit: 268})) + k.in(t, .5, k.T(40, 194, p.second, 42, k.Q, {fit: 268}), 1);
}, nightlight(k, p, t) {
  const q = glide(part(t, 0, .8)); return k.cabin() + k.beam(0, 228, 360, q) + k.stood(238, q) + k.in(t, .3, k.T(180, 146, p.title, 46, k.K, {a: 'middle', fit: 304})) + k.in(t, .5, k.T(180, 196, p.second, 46, k.K, {a: 'middle', fit: 304}), 1);
}, showroom(k, p, t) {
  const q = glide(part(t, 0, .7)); return k.live() + k.stands(212, q) + k.in(t, .3, k.T(180, 144, p.title, 40, k.K, {a: 'middle', fit: 304})) + k.in(t, .5, k.M(180, 180, p.second, 27, k.S, {a: 'middle', fit: 304}), 1);
}}});
