// One figure over time: a curve is drawn month by month and the large number counts with it.
// Props: title, labels (three to eight, short: "Jan"), values (one for each). times: when the growth starts, when the last value is said.
import {amountOf, countUp, rowsOf} from '../../charts.js';
import {HAIR, piece} from '../../draw.js';

export const meta = {duration: 4.2, opens: true, says: true};
export const defaults = {title: 'Orders a month', labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', '', ''], values: ['12', '15', '14', '22', '30', '41', '', '']};

export const mount = piece(defaults, {
  draw({paper, titled, up, R, D, O, K, small, pale, quiet, ease, part, mix, clamp}, {title, labels, values}, t) {
    const rows = rowsOf(labels, values, 2), n = rows.length - 1, foot = 470, X = i => 24 + i * 246 / n, Y = r => foot - 214 * r.share, points = rows.map((r, i) => [X(i), Y(r)]), steps = points.slice(1).map((p, i) => Math.hypot(p[0] - points[i][0], p[1] - points[i][1]));
    const q = ease(t, .5, 1.8); let gone = q * steps.reduce((a, b) => a + b, 0), i = 0; while (i < n - 1 && gone > steps[i]) gone -= steps[i++];
    const f = clamp(gone / steps[i]), now = mix(rows[i].v, rows[i + 1].v, f), last = rows[n], said = q >= 1 || !last.v ? last.said : countUp(last.said, now / amountOf(last.said));
    return paper() + titled(t, title) + up(24, 206, said, 84, K, t, .4) + R(24, foot, 260 * ease(t, .2, .6), HAIR, pale) + D(`M${points.map(p => p.join(' ')).join('L')}`, q, K, 2.4, {join: 'round'}) + (q > 0 ? O(mix(X(i), X(i + 1), f), mix(Y(rows[i]), Y(rows[i + 1]), f), 5.5, K) : '')
      + rows.map((r, j) => small(X(j), foot + 22, r.name, j === n ? K : quiet, j ? 'middle' : 'start', part(t, .4 + j * .1, .3), 17, {fit: (j ? .78 : .6) * 246 / n})).join('');
  },
  beats: [.5, 2.3],
});
