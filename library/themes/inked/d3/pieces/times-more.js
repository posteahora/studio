// How many times more one thing gives than another: one block against a tower of them. A full screen.
// Props: title, value (two to eight), items (two {label}). times: the first, the second.
import {piece} from '../../kit.js';

export const meta = {duration: 4.2, live: true, opens: true, says: true};
export const defaults = {title: 'A face in the first second', value: 6, items: [{label: 'without'}, {label: 'with a face'}]};

export const mount = piece(defaults, {beats: [.4, 1], draw(k, {title, value, items}, t) {
  const {is, scene, heading, low, column, note, drop, range, shout, slam, g, K, W, Y, C, P, line, quake, sparks} = k, n = Math.max(2, Math.min(8, Math.round(value))), top = low(title) + 38, foot = 446, h = Math.min(56, (foot - top) / n), w = 92;
  return scene(t, {cy: 320, calm: true, f: is(C, C)}) + heading(t, title) + line([[24, foot], [336, foot]], K, 6) + drop(t, .4, column(44, foot, w, h - 4, 1, is(W, W, C, W))) + range(n).map(i => drop(t, 1 + i * .13, g({x: is(i % 2 ? 2 : -2, 0, i % 2 ? 3 : -3, i % 2 ? 2 : -2)}, column(212, foot - i * h, w, h - 4, 1, Y)))).join('') + note(90, foot + 32, items[0]?.label, 23, undefined, {a: 'middle', fit: 150}) + note(258, foot + 32, items[1]?.label, 23, undefined, {a: 'middle', fit: 160}) + g(quake(t, 1.6 + n * .13), slam(t, 1.4 + n * .13, 100, 312, g({x: 104, y: 330, turn: is(-8, -3, -5, -7)}, shout(0, 0, `×${value}`, 104, is(Y, Y, Y, P), {a: 'middle', fit: 170})))) + sparks(t, 1.6 + n * .13, 104, 300, 70, 12, is(W, W, K, K));
}});
