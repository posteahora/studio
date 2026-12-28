// How much of what: a short table for a recipe or an estimate. Under the face.
// Props: items (up to four {label, value}). times: each row.
import {piece} from '../../kit.js';

export const meta = {duration: 3.6, live: true, over: true};
export const defaults = {items: [{label: 'Flour', value: '500 g'}, {label: 'Butter', value: '120 g'}, {label: 'Salt', value: '1 tsp'}]};

export const mount = piece(defaults, {beats: [.1, .4, .7, 1], draw(k, {items}, t, {left}) {
  const {row, bye, is} = k, list = items.slice(0, 4), n = list.length, h = n > 3 ? 32 : 39;
  return bye(left, list.map((o, i) => row(t, .1 + i * .3, 46 + is(i % 2 * 8, 0, i % 2 * 8, (n - i) * 5 - 8), 490 - (n - i) * (h + 5), 262, h, o.label, {value: o.value, i, size: h * .58})).join(''));
}});
