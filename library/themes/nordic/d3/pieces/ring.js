// A share as a ring that closes round its number. Props: title, value (0 to 100), note ("out of 100"). times: when the number is said.
import {piece} from '../../draw.js';

export const meta = {duration: 4.2, opens: true, says: true};
export const defaults = {title: 'Clients who come back', value: 68, note: 'out of 100'};

export const mount = piece(defaults, {
  draw({paper, titled, D, T, S, K, M, pale, ease, part, clamp}, {title, value, note}, t) {
    const v = clamp(value, 0, 100), q = ease(t, .5, 1.5), way = 'M180 190A128 128 0 1 1 179.9 190';
    return paper() + titled(t, title) + D(way, 1, pale) + D(way, v / 100 * q, M, 7) + T(180, 352, String(Math.round(v * q)), 104, K, {a: 'middle', w: 200, o: part(t, .4, .3)}) + S(180, 390, note, K, 'middle', part(t, 1.4, .4), {fit: 180});
  },
  beats: [.5],
});
