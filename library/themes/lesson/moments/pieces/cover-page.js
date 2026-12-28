// The title of the video with the speaker large beside it, as on a cover. A full screen.
// Props: title (two to four words), second (the second row, may be left out). times: when the title is said.
import {glide, make, part} from '../../kit.js';

export const meta = {duration: 3.6, live: true, opens: true, says: true, shot: true, person: true};
export const defaults = {title: 'Three mistakes', second: 'in every sale'};

export const mount = make({defaults, beats: [.3], options: {shot: true}, draw(k, p, t) {
  const q = glide(part(t, 0, .7)); return k.live() + k.stands(t, 216, q) + k.title(Math.max(0, t - .3), `${p.title} ${p.second}`, {size: k.size, y: 96});
}});
