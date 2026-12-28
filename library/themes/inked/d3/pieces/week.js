// Seven days or hours: which one is the strongest. A full screen.
// Props: title, items ({label, value}, up to seven), best (its number), note. times: the strongest.
import {piece} from '../../kit.js';

export const meta = {duration: 4, live: true, opens: true, says: true};
export const defaults = {title: 'When they watch', items: [{label: 'M', value: 30}, {label: 'T', value: 45}, {label: 'W', value: 52}, {label: 'T', value: 88}, {label: 'F', value: 61}, {label: 'S', value: 24}, {label: 'S', value: 20}], best: 4, note: 'at 8 in the evening'};

export const mount = piece(defaults, {beats: [1.5], draw(k, {title, items, best, note: under}, t) {
  const {is, scene, heading, low, burst, O, T, mid, pop, slam, tag, K, W, Y, C, P, blend, on, line, note, sparks, black} = k, list = items.slice(0, 7), n = list.length, most = Math.max(...list.map(o => o.value)), step = 306 / n, top = low(title) + 40, foot = 420, y = o => foot - (foot - top - 24) * o.value / most, x = i => 27 + step * (i + .5), way = list.map((o, i) => [x(i), y(o)]), q = k.part(t, .3, 1.1);
  return scene(t, {cy: 300, calm: true, f: is(C, C)}) + heading(t, title) + list.map((o, i) => line([[x(i), foot], [x(i), top]], K, 2, 1, {dash: [3, 7], o: .6})).join('') + line(way, K, 13, q, {cap: 'round'}) + line(way, is(W, W, C, W), 6, q, {cap: 'round'}) + list.map((o, i) => pop(t, .3 + i * 1.1 / n, x(i), y(o), O(x(i), y(o), 10, is(W, W, W, W), {stroke: K, sw: 5})) + pop(t, .3 + i * .06, x(i), foot + 20, i === best - 1 && t > 1.5 ? k.badge(x(i), foot + 22, 19, o.label, Y) : note(x(i), foot + 29, o.label, 22, undefined, {a: 'middle', fit: step}))).join('') + (best ? slam(t, 1.5, x(best - 1), y(list[best - 1]), burst(x(best - 1), y(list[best - 1]), 40, 40, is(Y, Y, Y, P), {n: 13, seed: 3}) + k.sign('star', x(best - 1), y(list[best - 1]), 30, on(is(Y, Y, Y, P)))) + sparks(t, 1.7, x(best - 1), y(list[best - 1]), 40, 11, is(W, W, K, K)) : '') + (under ? slam(t, 1.9, 180, 478, tag(180, 462, under, 21, {f: is(K, K, K, K)})) : '');
}});
