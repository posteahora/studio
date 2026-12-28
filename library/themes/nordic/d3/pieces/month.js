// A month whose taken days fill up, and how many are left. Props: title (the month), days (28 to 31), starts (the weekday of the 1st, Monday is 1),
// busy (the taken days in one string), notes (two short lines). times: when the taken days are said, when the rest is.
import {listOf} from '../../charts.js';
import {piece} from '../../draw.js';

export const meta = {duration: 4.2, opens: true, says: true};
export const defaults = {title: 'March', days: 31, starts: 1, busy: '2 3 5 6 8 9 10 12 13 15 16 17 19 20 22 23 26 27 29 30', notes: ['days are taken,', '11 are left']};

export const mount = piece(defaults, {
  draw({paper, ups, up, R, T, K, M, on, cell, quiet, wide, range, part, clamp}, {title, days, starts, busy, notes}, t) {
    const n = Math.round(clamp(days, 28, 31)), first = Math.round(clamp(starts, 1, 7)) - 1, taken = new Set(listOf(busy, 31).filter(d => d >= 1 && d <= n)), full = d => taken.has(d) && t > .7 + d * .045, x = 24 + wide(taken.size, 76) + 14;
    return paper() + ups(24, 112, title, K, t, .1) + range(n).map(i => { const d = i + 1, j = first + i, bx = 24 + j % 7 * 37.5, by = 132 + Math.floor(j / 7) * 45, o = part(t, .15 + i * .012, .3); return R(bx, by, 35, 42, full(d) ? M : cell, o) + T(bx + 17.5, by + 27, d, 17, full(d) ? on(M) : quiet, {a: 'middle', w: 400, ls: 0, fit: 0, o}); }).join('')
      + up(24, 476, [...taken].filter(full).length, 76, K, t, .7) + ups(x, 450, notes[0], K, t, .9) + ups(x, 474, notes[1], K, t, 2.3);
  },
  beats: [.7, 2.3],
});
