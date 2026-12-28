// Two roads from one start: what happens with each. A full screen.
// Props: title, items (two {label, value}), start, unit. times: the first road, the second.
import {piece} from '../../kit.js';

export const meta = {duration: 4.2, live: true, opens: true, says: true};
export const defaults = {title: 'After three months', items: [{label: 'one reel a month', value: 140}, {label: 'three a week', value: 900}], start: 100, unit: ''};

export const mount = piece(defaults, {beats: [.4, 1.5], draw(k, {title, items, start, unit}, t) {
  const {is, scene, heading, low, line, along, F, g, tag, big, ease, slam, K, W, Y, C, P, range, O, blend, sparks, burst, T, mid, on} = k, two = items.slice(0, 2), most = Math.max(...two.map(o => o.value), start), top = low(title) + 74, foot = 440, y = v => foot - (foot - top) * v / most, num = v => Number(v).toLocaleString('en-US').replaceAll(',', ' ');
  const road = v => range(21).map(i => { const q = i / 20; return [48 + 214 * q, y(start + (v - start) * q ** 1.9)]; });
  return scene(t, {cy: 330, calm: true, f: is(C, C)}) + heading(t, title) + line([[30, foot + 14], [332, foot + 14]], K, 5) + two.map((o, i) => { const hot = o.value === most, way = road(o.value), a = i ? 1.5 : .4, q = ease(t, a, .8), [X, Q] = along(way, q), [px, py] = along(way, Math.max(0, q - .03)), f = hot ? is(Y, Y, Y, P) : W, turn = Math.atan2(Q - py, X - px) * 180 / Math.PI; return line(way, K, hot ? 24 : 15, q, {cap: 'round'}) + line(way, f, hot ? 14 : 7, q, {cap: 'round'}) + (q > .1 ? g({x: X, y: Q, turn}, F([[-6, -27], [30, 0], [-6, 27]], K) + F([[-1, -16], [19, 0], [-1, 16]], f)) : '') + (hot ? slam(t, a + .8, 276, y(o.value) - 30, burst(270, y(o.value) - 24, 66, 42, is(P, Y, P, P), {n: 15, seed: 4}) + T(270, y(o.value) - 24 + mid(37), num(o.value) + unit, 37, on(is(P, Y, P, P)), {a: 'middle', fit: 94})) + slam(t, a + 1, 128, y(o.value) + 20, tag(120, y(o.value) + 4, o.label, 20, {room: 172})) : slam(t, a + .8, 300, y(o.value) - 6, tag(306, y(o.value) - 58, num(o.value) + unit, 28, {face: big, room: 86}) + tag(210, y(o.value) + 30 > 462 ? 462 : y(o.value) + 30, o.label, 18, {room: 236}))); }).join('') + O(48, y(start), 12, W, {stroke: K, sw: 6}) + k.note(30, foot + 38, num(start), 20);
}});
