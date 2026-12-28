// The title of the video with the speaker large beside it, as on a cover. A full screen.
// Props: title (two to four words), second (the second row, may be left out). times: when the title is said.
import {make, part, range} from '../../kit.js';

export const meta = {duration: 3.6, live: true, opens: true, says: true, shot: true, person: true};
export const defaults = {title: 'Three mistakes', second: 'in every sale'};

export const mount = make({defaults, beats: [.3], options: {shot: true}, draw(k, p, t) {
  const b = k.stage(t, {share: .56}); return b.m + k.in(t, .3, k.T(44, 178, p.title, 40, k.K, {fit: 252})) + k.in(t, .5, k.T(44, 222, p.second, 40, k.K, {fit: 252, weight: 500}), 1) + range(3).map(i => k.in(t, .8 + i * .25, k.box(44 + i * 30, 240, 20, part(t, 1.1 + i * .3, .3)))).join('');
}});
