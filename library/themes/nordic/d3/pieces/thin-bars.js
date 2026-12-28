// What there is most of: two to four thin bars, the first one heavy. Props: title, names (two to four), values ("42 %"). times: when each is said.
import {countUp, rowsOf} from '../../charts.js';
import {piece} from '../../draw.js';

export const meta = {duration: 4.2, opens: true, says: true};
export const defaults = {title: 'What people order most', names: ['Croissant', 'Coffee', 'Juice', 'Cake'], values: ['42 %', '31 %', '18 %', '9 %']};

export const mount = piece(defaults, {
  draw({paper, titled, up, T, R, K, M, cell, quiet, ease, part}, {title, names, values}, t) {
    return paper() + titled(t, title) + rowsOf(names, values).map((r, i) => { const y = 212 + i * 84, q = ease(t, .5 + i * .35, .8), c = i ? quiet : K; return up(24, y - 12, r.name, 30, c, t, .4 + i * .35, {fit: 170}) + T(284, y - 12, countUp(r.said, q), 30, c, {a: 'end', o: part(t, .5 + i * .35, .2), fit: 80}) + R(24, y, 260, 1, cell) + R(24, y - 1, 260 * r.share * q, i ? 2 : 4, i ? quiet : M); }).join('');
  },
  beats: [.4, .75, 1.1, 1.45],
});
