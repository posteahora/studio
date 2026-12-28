// The title of the video with the speaker large beside it, as on a cover. A full screen.
// Props: title (two to four words), second (the second row, may be left out). times: when the title is said.
import {glide, make, mix, part} from '../../kit.js';

export const meta = {duration: 3.6, live: true, opens: true, says: true, shot: true, person: true};
export const defaults = {title: 'Three mistakes', second: 'in every sale'};

export const mount = make({defaults, beats: [.3], options: {shot: true}, draw(k, p, t) {
  const q = glide(part(t, 0, .8)); return k.field() + k.O(180, 468, mix(430, 172, q), k.Q) + k.person(0, 0, mix(1, .74, q)) + k.in(t, .3, k.T(30, 142, p.title, 41, k.K, {fit: 300})) + k.in(t, .5, k.T(30, 188, p.second, 41, k.K, {fit: 300}), 1);
}});
