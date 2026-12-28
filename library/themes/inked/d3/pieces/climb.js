// A figure that grows from month to month: columns of the look, the last one shouts. A full screen.
// Props: title, items ({label, value}, three to six), unit. times: the last one.
import {piece} from '../../kit.js';

export const meta = {duration: 4.2, live: true, opens: true, says: true};
export const defaults = {title: 'Orders grew every month', items: [{label: 'Mar', value: 12}, {label: 'Apr', value: 19}, {label: 'May', value: 24}, {label: 'Jun', value: 41}, {label: 'Jul', value: 58}], unit: ''};

export const mount = piece(defaults, {beats: [1.6], draw(k, {title, items, unit}, t) {
  const {is, scene, heading, low, column, note, burst, T, mid, slam, land, part, K, W, Y, C, P, on, quake, g, line, sparks} = k, list = items.slice(0, 6), n = list.length, top = low(title) + 78, foot = 456, most = Math.max(...list.map(o => o.value)), step = 296 / n, w = step * .68, H = foot - top, at = i => [36 + i * step, H * list[i].value / most];
  const a = i => i === n - 1 ? 1.6 : .4 + i * .9 / (n - 1), last = at(n - 1);
  return scene(t, {cy: 330, calm: true, f: is(C, C)}) + heading(t, title) + g(quake(t, 1.85, 5), line([[24, foot], [336, foot]], K, 6) + list.map((o, i) => { const [x, h] = at(i), q = land(part(t, a(i), .4)), end = i === n - 1; return column(x, foot, w, h, q, end ? is(Y, Y, Y, Y) : is(W, W, C, W)) + note(x + w / 2, foot + 27, o.label, 20, undefined, {a: 'middle', fit: step - 2}) + (q > .9 && !end ? note(x + w / 2 + is(5, 0, 0, 0), foot - h - is(17, 9, 9, 9), `${o.value}${unit}`, 21, undefined, {a: 'middle', face: k.big, fit: step}) : ''); }).join(''))
    + slam(t, 1.95, last[0] + w / 2 - 4, foot - last[1] - 34, burst(last[0] + w / 2 - 6, foot - last[1] - 36, 47, 38, is(P, Y, P, P), {n: 13, seed: 2, w: 4}) + T(last[0] + w / 2 - 6, foot - last[1] - 36 + mid(31), `${list[n - 1].value}${unit}`, 31, on(is(P, Y, P, P)), {a: 'middle', fit: 64})) + sparks(t, 2.1, last[0] + w / 2 - 6, foot - last[1] - 36, 46, 10, is(W, W, K, K));
}});
