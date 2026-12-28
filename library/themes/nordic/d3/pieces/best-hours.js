// The twenty-four hours of a day as strokes, and the one that stands out. Props: title, values (24 numbers in one string, from midnight on),
// best (the hour as it is said: "20:00"). times: when the day is said, when the hour is.
import {listOf} from '../../charts.js';
import {HAIR, piece} from '../../draw.js';

export const meta = {duration: 4.2, opens: true, says: true};
export const defaults = {title: 'When they watch you', values: '2 1 1 1 1 2 4 9 14 12 10 11 16 19 15 12 13 17 25 34 38 30 16 6', best: '20:00'};

export const mount = piece(defaults, {
  draw({paper, titled, up, R, K, M, grey, small, quiet, range, ease, part}, {title, values, best}, t) {
    const given = listOf(values, 24), v = range(24).map(i => Math.max(0, given[i] ?? 0)), most = Math.max(1e-9, ...v), top = v.indexOf(most), foot = 460, marks = [0, 6, 12, 18].filter(h => Math.abs(h - top) > 2);
    return paper() + titled(t, title) + v.map((n, i) => { const on = i === top && t > 1.7, h = 192 * n / most * ease(t, .4 + i * .035, .6); return R(24 + i * 11.1, foot - h, on ? 4 : 1.8, h, on ? M : quiet); }).join('') + R(24, foot, 260, HAIR, grey) + [...marks, top].map(h => small(24 + h * 11.1 + 1, foot + 22, h, h === top ? K : quiet, h ? 'middle' : 'start', part(t, .4, .4))).join('') + up(24, 214, best, 72, K, t, 1.8);
  },
  beats: [.4, 1.8],
});
