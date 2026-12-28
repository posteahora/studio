// The title of the video with the speaker large beside it, as on a cover. A full screen.
// Props: title (two to four words), second (the second row, may be left out). times: when the title is said.
import {glide, make, mix, part} from '../../kit.js';

export const meta = {duration: 3.6, live: true, opens: true, says: true, shot: true, person: true};
export const defaults = {title: 'Three mistakes', second: 'in every sale'};

export const mount = make({defaults, beats: [.3], options: {shot: true}, draw(k, p, t) {
  const q = glide(part(t, 0, .7)), y = 236; return k.ground(9) + k.window(0, mix(0, y, q), 360, mix(640, 640 - y, q), q) + k.in(t, .3, k.T(28, 150, p.title, 47, k.K, {fit: 268})) + k.in(t, .5, k.M(28, 200, p.second, 47, k.K, {fit: 268}), 1) + k.R(28, 219, 44 * glide(part(t, .8, .5)), 5, k.Q);
}});
