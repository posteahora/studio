// The title of the video with the speaker large beside it, as on a cover. A full screen.
// Props: title (two to four words), second (the second row, may be left out). times: when the title is said.
import {glide, make, mix, part} from '../../kit.js';

export const meta = {duration: 3.6, live: true, opens: true, says: true, shot: true, person: true};
export const defaults = {title: 'Three mistakes', second: 'in every sale'};

export const mount = make({defaults, beats: [.3], options: {shot: true}, draw(k, p, t) {
  const q = glide(part(t, 0, .7)); return k.R(0, 0, 360, 640, k.G) + k.window(mix(0, 20, q), mix(0, 246, q), mix(360, 320, q), mix(640, 394, q), 1) + k.in(t, .25, k.lab(14, 88, 300, 158, k.Q, k.Y) + k.T(162, 172, p.title, 54, k.on(k.Q), {a: 'middle', fit: 268}) + k.line(80, 188, 280, 188, k.Y, 1.4) + k.M(162, 220, p.second, 25, k.Y, {a: 'middle', fit: 264}));
}});
