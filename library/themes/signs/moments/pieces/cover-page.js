// The title of the video with the speaker large beside it, as on a cover. A full screen.
// Props: title (two to four words), second (the second row, may be left out). times: when the title is said.
import {make, part, soft} from '../../kit.js';

export const meta = {duration: 3.6, live: true, opens: true, says: true, shot: true, person: true};
export const defaults = {title: 'Three mistakes', second: 'in every sale'};

export const mount = make({defaults, beats: [.3], options: {shot: true}, draw(k, p, t) {
  return k.live(0, 0, 1 + .04 * soft(part(t, 0, 3.6))) + k.in(t, .25, k.sign_(22, 386, 280, 100, p.title, {sub: p.second, way: 'away', size: 32}));
}});
