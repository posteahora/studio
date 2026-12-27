// The speaker talks to themselves: the upper window asks, the lower one answers, and the one that is silent stands still under a veil.
// Props: ask, answer (short). times: when each is said.
import {HAIR, piece} from '../../draw.js';

export const meta = {duration: 4.4, live: true, opens: true, freeze: [0.6, 1.9], stills: [0.1], says: true};
export const defaults = {ask: 'How much is it?', answer: 'From 900 €'};

export const mount = piece(defaults, {
  draw({paper, me, at, frame, R, N, K, swap, stay, fade, bye, ease, mix}, {ask, answer}, t, {left}) {
    const turn = ease(t, 1.9, .5), q = ease(t, .1, .8), out = 1 - stay(9, 0, 1, left), top = frame([0, 0, 360, 640], [24, 24, 312, 262], q), y = mix(640, 370, q), low = frame([24, y, 312, 262], [0, 0, 360, 640], out), upper = () => me(...top, q), lower = () => me(...low, 1 - out);
    return paper() + (t < 1.9 ? upper() : at(1, upper)) + R(...top, N, .66 * turn) + fade(bye(left), R(24, mix(300, 356, turn), 312 * ease(t, .6, .6), HAIR, K) + swap(24, 342, [ask, answer], [.7, 1.95], 38, K, t, {fit: 312})) + (q > .3 ? (t < 1.9 ? at(2, lower) : lower()) + R(...low, N, .66 * (1 - turn)) : '');
  },
  beats: [.6, 1.9],
}, {shot: true, stands: 4.4, stops: [.6, 1.9], stills: [.1]});
