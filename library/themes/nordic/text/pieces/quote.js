// A client's words, row by row, beside an upright line that grows as they are read. A full screen.
// Props: rows (two to four, up to 18 letters each), by (who said it). times: when each row is said.
import {HAIR, piece} from '../../draw.js';

export const meta = {duration: 4.2, live: true, opens: true, says: true};
export const defaults = {rows: ['I thought we had', 'to move out.', 'It was only', 'the lamp.'], by: 'Lucy, a client'};

export const mount = piece(defaults, {
  draw({paper, clip, R, S, T, K, come, ease, part}, {rows, by}, t) {
    const list = rows.filter(Boolean), at = [.4, 1, 1.7, 2.3], y0 = 204 + (4 - list.length) * 20, high = list.reduce((sum, _, i) => sum + 41 * ease(t, at[i] - .1, .5), 0);
    return paper() + R(24, y0, HAIR, high, K) + list.map((s, i) => { const q = come(t, at[i], .55); return clip(27, y0 + i * 41, 333, 43, T(42 - 40 * (1 - q), y0 + 32 + i * 41, s, 38, K, {o: q, fit: 304})); }).join('')
      + S(42, y0 + 36 + list.length * 41, by, K, 'start', part(t, at[list.length - 1] + .7, .4));
  },
  beats: [.4, 1, 1.7, 2.3],
});
