// Three steps in one window: pictures, numbers and names turn over together. A full screen.
// Props: steps (two or three, one word), notes (a few words for each), images (one of the user's own for each step). times: when each step is said.
import {piece} from '../../draw.js';

export const meta = {duration: 4.2, live: true, opens: true, says: true};
export const defaults = {steps: ['Order', 'Pay', 'Pick up'], notes: ['on your phone', 'at the counter', 'without a queue'], images: []};

export const mount = piece(defaults, {
  draw({paper, S, T, K, W, clip, ph, come, ease}, {steps, notes}, t) {
    const list = steps.filter(Boolean), m = [1.45, 2.85].slice(0, list.length - 1).reduce((sum, a) => sum + ease(t, a, .65), 0), w = 256 * ease(t, .1, .7), high = 310, each = make => list.map((s, i) => Math.abs(i - m) >= 1 ? '' : make(s, i)).join('');
    const numbers = c => each((_, i) => T(24, 212 + (i - m) * high, String(i + 1), 150, c, {w: 200, fit: 0, o: i ? 1 : come(t, .3, .5)}));
    return paper() + clip(360 - w, 84, w, high, each((_, i) => ph(i, 104, 84 + (i - m) * high, 256, high, 1, .12))) + clip(0, 84, 360 - w, high, numbers(K)) + clip(360 - w, 84, w, high, numbers(W))
      + clip(0, 400, 360, 58, each((s, i) => T(104, 444 + (i - m) * 58 + (i ? 0 : 58 * (1 - come(t, .5, .5))), s, 46, K))) + clip(0, 458, 360, 30, each((_, i) => S(104, 478 + (i - m) * 30 + (i ? 0 : 30 * (1 - come(t, .6, .5))), notes[i], K)));
  },
  beats: [.5, 1.7, 3.1],
});
