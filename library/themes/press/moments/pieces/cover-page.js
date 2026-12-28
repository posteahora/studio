// The title of the video with the speaker large beside it, as on a cover. A full screen.
// Props: title (two to four words), second (the second row, may be left out). times: when the title is said.
import {glide, make, part} from '../../kit.js';

export const meta = {duration: 3.6, live: true, opens: true, says: true, shot: true, person: true};
export const defaults = {title: 'Three mistakes', second: 'in every sale'};

export const mount = make({defaults, beats: [.3], options: {shot: true}, draw: {front(k, p, t) {
  return k.ground(t) + k.in(t, 0, k.plain(130, 230, 208, 342, k.window(130, 230, 208, 342, 1)) + k.columns(232, 42, 22, 96)) + k.title(t, `${p.title} ${p.second}`, {size: 47, y: 102}) + k.in(t, .5, k.R(22, 212, 316, 1.2, k.K));
}, dots(k, p, t) {
  const q = glide(part(t, 0, .7)); return k.live() + k.stands(t, 216, q) + k.title(Math.max(0, t - .3), `${p.title} ${p.second}`, {size: 60, y: 94});
}, cuttings(k, p, t) {
  const q = glide(part(t, 0, .7)); return k.live() + k.stands(t, 216, q) + k.title(Math.max(0, t - .3), `${p.title} ${p.second}`, {size: 37, y: 98});
}}});
