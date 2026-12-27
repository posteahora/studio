// The speaker's window goes from stop to stop along a thin line, a word beside each. Props: words (three, one word each). times: when each is said.
import {HAIR, piece} from '../../draw.js';

export const meta = {duration: 4.4, live: true, opens: true, says: true};
export const defaults = {words: ['Look', 'Measure', 'Move']};

export const mount = piece(defaults, {
  draw({paper, me, frame, D, K, up, fade, bye, stay, ease}, {words}, t, {left}) {
    const q = stay(t, .1, .7, left), a = ease(t, 1.35, .6), b = ease(t, 2.6, .6), place = frame(frame([24, 84, 150, 150], [186, 214, 150, 150], a), [24, 344, 150, 146], b);
    return paper() + fade(bye(left), D('M99 159L261 289L99 417', Math.max(.0001, (a + b) / 2), K, HAIR) + up(336, 176, words[0], 42, K, t, .7, {a: 'end', fit: 150}) + up(24, 304, words[1], 42, K, t, 1.7, {fit: 150}) + up(336, 432, words[2], 42, K, t, 2.95, {a: 'end', fit: 150})) + me(...frame([0, 0, 360, 640], place, q), q);
  },
  beats: [.7, 1.7, 2.95],
}, {shot: true, stands: 4.4});
