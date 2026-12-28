// Two or three figures of one thing in a row: area, rooms, price; days, people, budget. Under the face.
// Props: items [{label, value}] (two or three). times: when each is said.
import {shared} from '../../parts.js';

export const meta = {duration: 3.6, live: true, over: true, tall: true, says: true};
export const defaults = {items: [{label: 'area', value: '64 m²'}, {label: 'rooms', value: '3'}, {label: 'metro', value: '4 min'}]};
const AT = [.1, .5, .9];

export const mount = shared(defaults, {beats: AT, draw(k, {items}, t) {
  const {plate, T, M, ink, fs, ss, enter, is, mid} = k, list = items.slice(0, 3), n = Math.max(1, list.length), gap = 12, w = (312 - gap * (n - 1)) / n, h = 82, y = 488 - h, dx = is(0, 0, 0, 0, 3), z = Math.min(...list.map(e => k.sized(e.value, fs(30), w - 24)), fs(30));
  return list.map((e, i) => { const x = 24 + i * (w + gap); return enter(t, AT[i], plate(x, y, w, h) + T(x + w / 2 + dx, y + 31 + mid(z), e.value, z, ink.hot, {a: 'middle', fit: w - 22}) + M(x + w / 2 + dx, y + h - is(15, 19, 15, 16, 15), e.label, ss(18), ink.ink, {a: 'middle', fit: w - 20}), {x: x + w / 2, y: y + h / 2, far: .8}); }).join('');
}}, {over: true});
