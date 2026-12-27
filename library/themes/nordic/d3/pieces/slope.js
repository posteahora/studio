// Before and after for two or three things: lines that climb or fall, the first one is the point. Props: title, sides (two: "before", "now"),
// names (two or three), before, after (a figure for each). times: when each line is said.
import {amountOf, apart} from '../../charts.js';
import {HAIR, piece} from '../../draw.js';

export const meta = {duration: 4.2, opens: true, says: true};
export const defaults = {title: 'Out of 100, say the clients', sides: ['before', 'now'], names: ['Light', 'Order', 'Noise'], before: ['40', '30', '58'], after: ['82', '66', '24']};

export const mount = piece(defaults, {
  draw({paper, titled, ups, R, D, O, T, K, pale, quiet, ease, part, mix}, {title, sides, names, before, after}, t) {
    const list = names.map((name, i) => ({name, i})).filter(r => r.name), foot = 476, a = list.map(r => amountOf(before[r.i])), b = list.map(r => amountOf(after[r.i])), most = Math.max(1e-9, ...a, ...b), Y = v => foot - 270 * v / most, left = apart(a.map(Y), 25), right = apart(b.map(Y), 25);
    return paper() + titled(t, title) + ups(84, 160, sides[0], K, t, .4, 'end') + ups(228, 160, sides[1], K, t, .4) + R(84, 176, HAIR, foot - 176, pale, part(t, .3, .4)) + R(228, 176, HAIR, foot - 176, pale, part(t, .3, .4))
      + list.map(({name, i}, j) => { const s = .7 + j * .5, q = ease(t, s, .8), c = j ? quiet : K; return O(84, Y(a[j]), 4 * part(t, s, .2), c) + (q > 0 ? D(`M84 ${Y(a[j])}L${mix(84, 228, q)} ${mix(Y(a[j]), Y(b[j]), q)}`, 1, c, j ? 1.4 : 2.6) : '') + O(228, Y(b[j]), 4 * part(t, s + .7, .2), c) + T(72, left[j] + 7, before[i], 22, c, {a: 'end', o: part(t, s, .3)}) + T(240, right[j] + 7, `${after[i]} ${name}`, 22, c, {o: part(t, s + .65, .3), w: j ? 300 : 500, fit: 106}); }).join('');
  },
  beats: [.7, 1.2, 1.7],
});
