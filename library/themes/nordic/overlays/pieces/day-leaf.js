// A leaf of a calendar beside the head: the days turn over up to the one that is said. Props: day (1 to 31), month, note (the hour).
// times: when the day is said.
import {piece} from '../../draw.js';

export const meta = {duration: 4.2, live: true, says: true};
export const defaults = {day: 14, month: 'March', note: '11:00'};

export const mount = piece(defaults, {
  draw({card, R, T, clip, K, M, on, range, ease, clamp}, {day, month, note}, t) {
    const last = Math.round(clamp(day, 1, 31)), m = [.7, 1.1, 1.5].reduce((sum, a) => sum + ease(t, a, .38), 0), little = {a: 'middle', w: 500, ls: 0, fit: 72};
    return card(262, 92, 80, 100, ease(t, .1, .5), R(262, 92, 80, 26, M) + T(302, 111, month, 15, on(M), little) + clip(262, 118, 80, 74, range(4).map(i => T(302, 176 + (i - m) * 65, String((last - 4 + i + 31) % 31 + 1), 54, K, {a: 'middle', fit: 72})).join(''))) + (note && t > 1.9 ? card(262, 192, 80, 28, ease(t, 1.95, .35), T(302, 212, note, 17, on(M), little), M) : '');
  },
  beats: [1.9],
}, {over: true});
