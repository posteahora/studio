// How a sum grows until it reaches a goal. A full screen.
// Props: title, items ({label, value}, three to seven), goal, unit. times: the goal is reached.
import {piece} from '../../kit.js';

export const meta = {duration: 4.4, live: true, opens: true, says: true};
export const defaults = {title: 'A camera in five months', items: [{label: 'Jan', value: 90}, {label: 'Feb', value: 200}, {label: 'Mar', value: 290}, {label: 'Apr', value: 420}, {label: 'May', value: 520}], goal: 500, unit: '$'};

export const mount = piece(defaults, {beats: [2.2], draw(k, {title, items, goal, unit}, t) {
  const {is, scene, heading, low, column, note, line, tag, slam, land, part, K, W, Y, C, P, big, burst, sign, on, sparks, quake, g} = k, list = items.slice(0, 7), n = list.length, top = low(title) + 72, foot = 452, most = Math.max(goal, ...list.map(o => o.value)), y = v => foot - (foot - top) * v / most, step = 300 / n, w = step * .74, won = list.findIndex(o => o.value >= goal);
  return scene(t, {cy: 330, calm: true, f: is(C, C)}) + heading(t, title) + line([[24, foot], [336, foot]], K, 6) + list.map((o, i) => { const x = 30 + i * step + (step - w) / 2, a = i === won ? 2.2 : .4 + i * .32; return column(x, foot, w, foot - y(o.value), land(part(t, a, .4)), i === won ? Y : is(P, W, C, W)) + note(x + w / 2, foot + 27, o.label, 19, undefined, {a: 'middle', fit: step - 2}); }).join('') + line([[24, y(goal)], [336, y(goal)]], K, 9, part(t, .2, .4)) + line([[24, y(goal)], [336, y(goal)]], is(W, Y, P, P), 4, part(t, .2, .4), {dash: [12, 8]}) + slam(t, .5, 80, y(goal) - 24, tag(82, y(goal) - 48, `${unit}${goal}`, 28, {face: big, room: 130})) + (won >= 0 ? (x => g(quake(t, 2.5), slam(t, 2.5, x, y(list[won].value) - 26, burst(x, y(list[won].value) - 30, 36, 34, is(P, Y, P, P), {n: 13, seed: 4}) + sign('check', x, y(list[won].value) - 30, 32, on(is(P, Y, P, P)), 7))) + sparks(t, 2.7, x, y(list[won].value) - 30, 40, 11, is(W, W, K, K)))(Math.min(310, 30 + won * step + step / 2)) : '');
}});
