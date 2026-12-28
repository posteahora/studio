// How many are left at each step: slanted slabs that grow shorter. A full screen.
// Props: title, items ({label, value}, three or four). times: each step.
import {piece} from '../../kit.js';

export const meta = {duration: 4.4, live: true, opens: true, says: true};
export const defaults = {title: 'From view to client', items: [{label: 'saw it', value: 1000}, {label: 'wrote', value: 180}, {label: 'bought', value: 42}]};

export const mount = piece(defaults, {beats: [.4, 1.1, 1.8, 2.5], draw(k, {title, items}, t) {
  const {is, scene, heading, low, F, T, M, mid, thrown, sign, slam, K, W, Y, C, P, D, A, blend, on, dots, poly, outline, hatch, black, g} = k, list = items.slice(0, 4), n = list.length, top = low(title) + 26, step = (484 - top) / n, h = step - 12, wide = i => 304 - i * (304 - 168) / (n - 1), num = v => Number(v).toLocaleString('en-US').replaceAll(',', ' '), fills = is([W, C, P, Y], [A, blend(A, C, .5), blend(Y, W, .4), Y], [W, C, P, Y], [W, W, W, P]);
  return scene(t, {cy: 330, calm: true, f: is(D, C)}) + heading(t, title) + list.map((o, i) => { const y = top + i * step, w = wide(i), next = i < n - 1 ? wide(i + 1) + 14 : w - 24, f = i === n - 1 ? fills[3] : fills[i], shape = [[180 - w / 2, y], [180 + w / 2, y], [180 + next / 2, y + h], [180 - next / 2, y + h]], z = Math.min(46, h * .56); return thrown(t, .4 + i * .7, g({x: 4, y: 6}, F(shape, K, {o: is(1, 1, .3, 1)})) + poly(shape, F(shape, f) + (black && f === W ? hatch(180 - w / 2, y + h * .6, w, h * .4, K, 9, 1, .5) : dots(blend(f, K, .16), y + h * .4, h * .6, 0, 4, {p: 11}))) + outline(shape, 5) + T(180, y + h * .52, num(o.value), z, on(f), {a: 'middle', fit: next - 20}) + M(180, y + h * .52 + 22, o.label, 20, on(f), {a: 'middle', fit: next - 20}), {dx: i % 2 ? 360 : -360}); }).join('');
}});
