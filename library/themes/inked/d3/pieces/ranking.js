// Places from first to last. A full screen.
// Props: title, items ({label, value}, three to five, best first), unit. times: each place.
import {piece} from '../../kit.js';

export const meta = {duration: 4.4, live: true, opens: true, says: true};
export const defaults = {title: 'What people save', items: [{label: 'Lists', value: 412}, {label: 'Mistakes', value: 290}, {label: 'Before and after', value: 178}, {label: 'Jokes', value: 64}], unit: ''};

export const mount = piece(defaults, {beats: [.4, .9, 1.4, 1.9, 2.4], draw(k, {title, items, unit}, t) {
  const {is, scene, heading, low, row, C} = k, list = items.slice(0, 5), n = list.length, top = low(title) + 28, step = Math.min(82, (490 - top) / n);
  return scene(t, {cy: 330, f: is(C, C)}) + heading(t, title) + list.map((o, i) => { const h = (step - 10) * (i ? .88 : 1), w = 310 - i * is(8, 0, 6, 10); return row(t, .4 + i * .5, 25 + is(i * 4, 0, i % 2 * 6, i * 2), top + i * step, w, h, o.label, {sign: i + 1, value: `${o.value}${unit}`, i, lit: !i, size: h * (i ? .42 : .46)}); }).join('');
}});
