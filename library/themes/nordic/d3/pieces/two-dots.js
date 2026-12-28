// The way from one figure to another, for two or three things: an open dot, a full one and the line between. Props: title, names, before, after
// (a figure for each, all in one unit), most (the end of the scale: 100). times: when each is said.
import {amountOf, countUp} from '../../charts.js';
import {piece} from '../../draw.js';

export const meta = {duration: 4.2, opens: true, says: true};
export const defaults = {title: 'Out of 100, before and now', names: ['Light', 'Space', 'Order'], before: ['40', '45', '30'], after: ['80', '62', '75'], most: 100};

export const mount = piece(defaults, {
  draw({paper, titled, up, R, O, T, small, N, K, M, cell, quiet, ease, part, mix, clamp}, {title, names, before, after, most}, t) {
    const list = names.map((name, i) => ({name, said: [before[i], after[i]], a: amountOf(before[i]), b: amountOf(after[i])})).filter(r => r.name), end = Math.max(most, ...list.flatMap(r => [r.a, r.b]), 1e-9), X = v => 24 + 260 * v / end;
    return paper() + titled(t, title) + list.map(({name, said, a, b}, i) => {
      const y = 240 + i * 92, q = ease(t, .7 + i * .5, .8), x = X(mix(a, b, q)), open = 6 * part(t, .5 + i * .3, .3);
      return up(24, y - 40, name, 25, K, t, .4 + i * .3, {fit: 256}) + R(24, y, 260, 1, cell) + R(Math.min(X(a), x), y - 1, Math.abs(x - X(a)), 3, M) + O(X(a), y + .5, open + .8, K) + O(X(a), y + .5, open - .8, N) + (q > 0 ? O(x, y + .5, 7, M) : '') + T(clamp(x, 34, 274), y - 12, b ? countUp(said[1], mix(a, b, q) / b) : said[1], 24, K, {a: 'middle', o: part(t, .8 + i * .5, .3), fit: 70}) + small(clamp(X(a), 34, 274), y + 28, said[0], quiet, 'middle', part(t, .6 + i * .3, .3));
    }).join('');
  },
  beats: [.7, 1.2, 1.7],
});
