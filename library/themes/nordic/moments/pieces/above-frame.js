// The picture shrinks to a window and the speaker's head stands out above it. Props: words (two or three). times: when they are said.
import {piece} from '../../draw.js';

export const meta = {duration: 4.4, live: true, opens: true, person: true, says: true};
export const defaults = {words: 'Out of the ordinary'};

export const mount = piece(defaults, {
  draw({paper, live, person, clip, frame, G, K, up, fade, bye, headTop, stay, mix, clamp}, {words}, t, {left}) {
    const q = stay(t, .2, .9, left), s = mix(1, .8, q), top = clamp(headTop * .8 + 62, 80, 260), dy = (top - headTop * .8) * q, [x, y, w, h] = frame([0, 0, 360, 640], [36, top + 74, 288, 456 - top - 74], q), moved = marks => G({x: 36 * q, y: dy, s}, marks);
    return paper() + clip(x, y, w, h, moved(live())) + clip(x, 0, w, y + h, moved(person())) + fade(bye(left), up(36, 494, words, 34, K, t, 1.2, {fit: 248}));
  },
  beats: [1.2],
}, {shot: true, stands: 4.4});
