// The title of the video with the speaker large beside it, as on a cover. A full screen.
// Props: title (two to four words), second (the second row, may be left out). times: when the title is said.
import {make} from '../../kit.js';

export const meta = {duration: 3.6, live: true, opens: true, says: true, shot: true, person: true};
export const defaults = {title: 'Three mistakes', second: 'in every sale'};

export const mount = make({defaults, beats: [.3], options: {shot: true}, draw: {parchment(k, p, t) {
  const b = k.stage(t, {share: .66}); return b.m + k.in(t, .3, k.T(180, 140, p.title, 44, k.K, {a: 'middle', fit: 300})) + k.in(t, .5, k.T(180, 186, p.second, 42, k.Q, {a: 'middle', fit: 300, font: k.quill}), 1);
}, castle(k, p, t) {
  const b = k.stage(t, {share: .67}); return b.m + k.in(t, .3, k.T(180, 138, p.title, 45, k.Q, {a: 'middle', fit: 304})) + k.in(t, .5, k.T(180, 186, p.second, 40, k.K, {a: 'middle', fit: 300}), 1);
}, gazette(k, p, t) {
  const b = k.stage(t, {share: .63}); return b.m + k.in(t, .3, k.T(180, 154, p.title, 42, k.K, {a: 'middle', fit: 306})) + k.in(t, .5, k.T(180, 202, p.second, 42, k.K, {a: 'middle', fit: 306}), 1);
}}});
