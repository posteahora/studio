// Shares or sums side by side as bars; the best one is the strong colour. A full screen.
// Props: title, items ({label, value}, two to five), unit, best (its number). times: the best one.
import {piece} from '../../kit.js';

export const meta = {duration: 4.2, live: true, opens: true, says: true};
export const defaults = {title: 'Where clients come from', items: [{label: 'Reels', value: 48}, {label: 'Friends', value: 31}, {label: 'Search', value: 17}], unit: '%', best: 1};

export const mount = piece(defaults, {beats: [.5], draw(k, {title, items, unit, best}, t) {
  const {is, scene, heading, low, gauge, note, T, big, soft, part, W, Y, C, P, K, blend, tag, slam, edged, shout} = k, list = items.slice(0, 5), n = list.length, top = low(title) + 30, step = Math.min(98, (480 - top) / n), most = Math.max(...list.map(o => o.value)), h = Math.min(40, step - 40);
  return scene(t, {cy: 330, calm: true, f: is(C, C)}) + heading(t, title) + list.map((o, i) => { const y = top + i * step, q = soft(part(t, .5 + i * .3, .8)), hot = i === best - 1, room = 226; return note(28, y + 19, o.label, 24, undefined, {fit: 220}) + (q > 0 ? gauge(32, y + 28, room, q * o.value / most, {h, colour: hot ? Y : is(blend(P, W, .25), W, C, W), back: is(blend(K, C, .3), blend(C, K, .25), W, W)}) : '') + slam(t, .5 + i * .3 + .5, 300, y + 28 + h / 2, k.g({x: 300, y: y + 28 + h / 2}, hot ? shout(0, 14, `${o.value}${unit}`, 42, Y, {a: 'middle', fit: 78}) : note(0, 12, `${o.value}${unit}`, 34, undefined, {a: 'middle', face: big, fit: 78}))); }).join('');
}});
