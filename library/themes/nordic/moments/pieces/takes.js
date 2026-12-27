// A reel of takes runs past and stops at the good one, which becomes the full picture. For "the seventh try", "after a hundred videos".
// Props: word (before the number), count (how many, 2 to 99). times: when it stops.
import {HAIR, piece} from '../../draw.js';

export const meta = {duration: 4.4, live: true, opens: true, stills: [0, 0.4, 0.8, 1.2, 1.6], says: true};
export const defaults = {word: 'take', count: 7};

export const mount = piece(defaults, {
  draw({paper, me, at, frame, R, S, T, K, fade, range, ease, part, clamp}, {word, count}, t, {left}) {
    const u = ease(t, .1, .6), run = ease(t, .5, 2), s = 6 * run, e = Math.max(ease(t, 3, .8), 1 - clamp((left - .05) / .5)), total = Math.round(clamp(count, 2, 99)), [x, y, w, h] = [104, 195, 232, 250], one = i => { const row = y + (i - s) * (h + 14); return row > 640 || row < -h ? '' : i === 6 ? me(x, row, w, h) : at(i % 5, () => me(x, row, w, h)); };
    return paper() + range(9).filter(i => i && i !== 6).map(one).join('') + (u < 1 ? me(...frame([0, 0, 360, 640], [x, y, w, h], u), u) : one(0)) + R(92, 0, HAIR, 640, K, u) + R(346, 0, HAIR, 640, K, u) + fade(1 - e, S(24, 300, word, K, 'start', part(t, .5, .3), {fit: 64}) + T(22, 352, String(1 + Math.round((total - 1) * run)), 58, K, {o: part(t, .5, .3), fit: 66}))
      + (s > 5.98 || e > 0 ? me(...frame([x, y, w, h], [0, 0, 360, 640], e), 1 - e) : one(6));
  },
  beats: [2.5],
}, {shot: true, stands: 4.4, stills: [0, .4, .8, 1.2, 1.6]});
