// A flat, a car, a trip or a dish with its main figures: the picture, the name, the price and three or four facts. A full screen.
// Props: title, price (may be left out), items [{label, value}] (three or four facts), images (one). times: when each fact is said.
import {shared} from '../../parts.js';

export const meta = {duration: 4.6, live: true, says: true};
export const defaults = {title: 'Flat by the park', price: '$98,000', items: [{label: 'area', value: '64 m²'}, {label: 'rooms', value: '3'}, {label: 'floor', value: '5 of 9'}, {label: 'to the metro', value: '4 min'}], images: []};
const AT = [1.2, 1.7, 2.2, 2.7];

export const mount = shared(defaults, {beats: AT, draw(k, {title, price, items}, t) {
  const {scene, over, plate, photo, clip, R, N, Y, W, T, M, X, ink, fs, ss, enter, slide, soft, part, is, pad, look, mid, said, on, block} = k, list = items.slice(0, 4), cut = 258, rows = Math.ceil(list.length / 2), h = Math.min(72, (492 - 332) / Math.max(1, rows) - 8), w = 146;
  return scene(t, {calm: true}) + slide(t, 0, 0, -cut, clip(0, 0, 360, cut, photo(0, 0, 0, 360, cut, 1.22 - .14 * soft(part(t, 0, 4)))) + R(0, cut, 360, 7, N) + (look === 'mobile' ? '' : R(0, cut - 6, 360, 6, Y)), .5) + (price ? enter(t, .9, said(332 - Math.min(230, k.roomOf(price, fs(28))) / 2, cut - 27, price, fs(28), {f: Y, room: 230}), {x: 250, y: cut}) : '') + slide(t, .3, -50, 0, X(28, cut + 58, title, fs(33), W, {fit: 304, e: 5}))
    + list.map((e, i) => { const x = 28 + (i % 2) * (w + 12), y = cut + 78 + Math.floor(i / 2) * (h + 14), z = Math.min(fs(24), fs(24) * h / 62); return enter(t, AT[i], plate(x, y, w, h) + T(x + pad, y + h * .37 + mid(z), e.value, z, ink.hot, {fit: w - 2 * pad}) + M(x + pad, y + h - is(9, 14, 9, 11, 10), e.label, ss(17), ink.dim, {fit: w - 2 * pad}), {x: x + w / 2, y: y + h / 2, far: .6}); }).join('') + over();
}});
