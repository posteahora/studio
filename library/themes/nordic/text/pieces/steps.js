// Three steps on one line, which travels on from each to the next. A full screen.
// Props: steps (two or three, one word each), notes (a few words for each). times: when each step is said.
import {HAIR, piece} from '../../draw.js';

export const meta = {duration: 4.2, live: true, opens: true, says: true};
export const defaults = {steps: ['Measure', 'Mark', 'Hang'], notes: ['the wall', 'the middle', 'at 150 cm']};

export const mount = piece(defaults, {
  draw({paper, R, S, T, K, come, ease, mix, clamp}, {steps, notes}, t) {
    const list = steps.filter(Boolean), moves = list.length - 1, m = [1.45, 2.85].slice(0, moves).reduce((sum, a) => sum + ease(t, a, .7), 0);
    return paper() + R(24, 300, 336 * ease(t, .1, .7), HAIR, K) + list.map((s, i) => {
      const x = 24 + (i - m) * 340, o = mix(.25, 1, clamp(1 - Math.abs(i - m))) * (i ? 1 : come(t, .4, .6)), more = {o, fit: 260};
      return Math.abs(i - m) > 1.3 ? '' : T(x - 4, 280, String(i + 1), 150, K, {w: 200, o, fit: 0}) + R(x, 300, HAIR, 14, K) + T(x, 364, s, 46, K, more) + S(x, 392, notes[i], K, 'start', o, {fit: 260});
    }).join('');
  },
  beats: [.4, 1.7, 3.1],
});
