// The title of the video with the speaker large beside it, as on a cover. A full screen.
// Props: title (two to four words), second (the second row, may be left out). times: when the title is said.
import {glide, make, part} from '../../kit.js';

export const meta = {duration: 3.6, live: true, opens: true, says: true, shot: true, person: true};
export const defaults = {title: 'Three mistakes', second: 'in every sale'};

export const mount = make({defaults, beats: [.3], options: {shot: true}, draw(k, p, t) {
  const b = k.stage(t, {share: .6}); return b.m + k.in(t, .3, k.T(28, 146, p.title, 48, k.K, {fit: 268})) + k.in(t, .5, k.T(28, 198, p.second, 48, k.K, {fit: 268, weight: 500}), 1) + k.R(22, 222, 280, 6, k.L) + k.R(28, 222, 304 * glide(part(t, .5, 2)), 6, k.Q);
}});
