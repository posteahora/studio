// The title of the video with the speaker large beside it, as on a cover. A full screen.
// Props: title (two to four words), second (the second row, may be left out). times: when the title is said.
import {WIDE, X, glide, make, part} from '../../kit.js';

export const meta = {duration: 3.6, live: true, opens: true, says: true, shot: true, person: true};
export const defaults = {title: 'Three mistakes', second: 'in every sale'};

export const mount = make({defaults, beats: [.3], options: {shot: true}, draw(k, p, t) {
  const b = k.stage(t, {share: .56}), z = 44, w = Math.min(WIDE - 6, k.wide(p.second, z)); return b.m + k.in(t, .4, k.T(X, 160, p.title, z, k.K, {fit: WIDE})) + k.in(t, .6, k.hi(X + 2, 216, w, z * .9, glide(part(t, .9, .6))) + k.T(X + 2, 216, p.second, z, k.K, {fit: WIDE - 6}), 1);
}});
