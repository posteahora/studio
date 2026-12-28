// Two or three facts side by side. Under the face.
// Props: items ({label, value}). times: each fact.
import {piece} from '../../kit.js';

export const meta = {duration: 3.4, live: true, over: true};
export const defaults = {items: [{label: 'area', value: '64 m²'}, {label: 'rooms', value: '3'}, {label: 'metro', value: '4 min'}]};

export const mount = piece(defaults, {beats: [.1, .4, .7], draw(k, {items}, t, {left}) {
  const {is, plate, T, M, thrown, slam, bye, g, K, W, A, Y, P, H, on} = k, list = items.slice(0, 3), n = list.length, gap = 10, w = (304 - gap * (n - 1)) / n;
  return bye(left, list.map((o, i) => { const x = 28 + i * (w + gap) + w / 2, f = is(K, A, W, W); return slam(t, .1 + i * .3, x, 432, g({x, y: 432 + is(i % 2 * 8 - 4, 0, i % 2 * 8 - 4, -i * 6 + 6), turn: is(i % 2 ? 2 : -3, 0, i % 2 ? 1.6 : -2, -2)}, plate(-w / 2, -38, w, 78, f) + T(0, 6, o.value, 33, is(Y, H, H, P), {a: 'middle', fit: w - 18}) + M(0, 30, o.label, 19, is(W, K, K, K), {a: 'middle', fit: w - 16}))); }).join(''));
}});
