// What a sum is made of, as slabs laid on each other. A full screen.
// Props: title, items ({label, value}, two to four), unit. times: each slab.
import {piece} from '../../kit.js';

export const meta = {duration: 4.4, live: true, opens: true, says: true};
export const defaults = {title: 'What is inside $70', items: [{label: 'Work', value: 35}, {label: 'Materials', value: 21}, {label: 'Delivery', value: 14}], unit: '$'};

export const mount = piece(defaults, {beats: [.4, 1.1, 1.8, 2.5], draw(k, {title, items, unit}, t) {
  const {is, scene, heading, low, F, T, M, mid, K, W, A, Y, C, P, blend, on, dots, poly, box, outline, drop, g, black, hatch, quake} = k, list = items.slice(0, 4), n = list.length, sum = list.reduce((s, o) => s + o.value, 0), top = low(title) + 46, H = 480 - top, d = is(18, 0, 14, 10), x = 40, w = 262, fills = is([Y, P, W, C], [Y, A, blend(A, C, .5), W], [Y, W, C, P], [P, W, K, W]);
  let foot = 480; return scene(t, {cy: 320, calm: true, f: is(C, C)}) + heading(t, title) + g(quake(t, .8 + Math.floor((t - .4) / .7) * .7, 3), list.map((o, i) => { const h = Math.max(48, (H - n * 6) * o.value / sum); foot -= h + 5; const y = foot + 5, f = fills[i], front = box(x, y, w, h), z = Math.min(44, h * .62); return drop(t, .4 + i * .7, (d ? F([[x + w, y], [x + w + d, y - d], [x + w + d, y + h - d], [x + w, y + h]], blend(f, K, .4), {stroke: K, sw: 4.5}) + F([[x, y], [x + d, y - d], [x + w + d, y - d], [x + w, y]], blend(f, W, .45), {stroke: K, sw: 4.5}) : F(box(x + 5, y + 6, w, h), K)) + poly(front, F(front, f) + (black && f === W ? hatch(x + w * .6, y, w * .4, h, K, 9, 1, .5) : dots(blend(f, f === K ? W : K, .16), y, h, 0, 4.6, {p: 11}))) + outline(front, 5) + M(x + 18, y + h / 2 + mid(26), o.label, 26, on(f), {fit: 150}) + T(x + w - 16, y + h / 2 + mid(z), `${unit}${o.value}`, z, on(f), {a: 'end', fit: 100})); }).join(''));
}});
