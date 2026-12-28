// Where a thing stands between two ends, as a gauge with a needle. A full screen.
// Props: title, value (0 to 100), items (the names of the three parts), note. times: the needle stops.
import {piece} from '../../kit.js';

export const meta = {duration: 4, live: true, opens: true, says: true};
export const defaults = {title: 'Is your price fair?', value: 72, items: ['cheap', 'fair', 'dear'], note: 'ask three clients first'};

export const mount = piece(defaults, {beats: [.4], draw(k, {title, value, items, note: under}, t) {
  const {is, scene, heading, low, F, O, line, range, M, words, small, K, W, Y, C, P, H, D, PI, part, land, g, tag, slam, big, on, dots, blend, black, hatch, poly} = k, x = 180, y = Math.max(356, low(title) + 176), r = 146, names = items.slice(0, 3), n = names.length, arc = (a, b, R1, R2) => [...range(17).map(i => [x + R1 * Math.cos(a + (b - a) * i / 16), y + R1 * Math.sin(a + (b - a) * i / 16)]), ...range(17).map(i => [x + R2 * Math.cos(b - (b - a) * i / 16), y + R2 * Math.sin(b - (b - a) * i / 16)])], fills = is([W, Y, P], [W, Y, P], [W, Y, C], [W, P, K]), q = value / 100, sway = t > 1.2 ? Math.sin(t * 9) * .012 : 0, a = -PI + PI * (q * land(part(t, .4, .8)) + sway), hot = Math.min(n - 1, Math.floor(q * n)), tip = [x + 116 * Math.cos(a), y + 116 * Math.sin(a)], side = [Math.cos(a + PI / 2) * 9, Math.sin(a + PI / 2) * 9];
  return scene(t, {cy: 300, calm: true, f: is(C, C)}) + heading(t, title) + g({x: 5, y: 8}, F(arc(-PI, 0, r, 62), K, {o: is(1, 1, .3, 1)})) + names.map((s, i) => { const A1 = -PI + PI * i / n, B = -PI + PI * (i + 1) / n, m = (A1 + B) / 2, p = arc(A1, B, r, 62), f = fills[i % 3]; return F(p, f, {stroke: K, sw: 6}) + g({x: x + 104 * Math.cos(m), y: y + 104 * Math.sin(m), turn: (m + PI / 2) * 180 / PI}, words(small, 0, 7, s, 23, on(f), {a: 'middle', fit: 104})); }).join('') + F([[x + side[0], y + side[1]], tip, [x - side[0], y - side[1]]], K, {stroke: black ? W : K, sw: 4}) + O(x, y, 19, is(W, W, W, P), {stroke: K, sw: 7}) + slam(t, 1.2, 180, y + 56, tag(180, y + 30, names[hot], 36, {face: big, f: is(Y, Y, Y, P)})) + slam(t, 1.6, 180, y + 108, tag(180, y + 92, under, 20));
}});
