// A question and its answer. The line is a slot: the question comes down to it and falls through, the answer comes out underneath.
// Stands over the speaker. Props: ask, answer (two to four short words each). times: when each is said.
import {LARGE, WHITE, piece} from '../../draw.js';

export const meta = {duration: 4.2, live: true, says: true};
export const defaults = {ask: 'And the wall?', answer: 'It stays.'};

export const mount = piece(defaults, {
  draw({shade, line, clip, T, come, ease}, {ask, answer}, t) {
    return shade() + clip(0, 358, 360, 74, T(24, 418 - 72 * (1 - come(t, .45, .6)) + 74 * ease(t, 1.75, .5), ask, LARGE, WHITE, {fit: 312})) + line(432, ease(t, .1, .7), WHITE)
      + clip(0, 434, 360, 76, T(24, 486 - 76 * (1 - come(t, 2.15, .6)), answer, LARGE, WHITE, {fit: 312}));
  },
  beats: [.45, 2.15],
}, {over: true});
