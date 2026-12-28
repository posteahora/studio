// Two to four stops of a day or a trip on a drawn path. A full screen.
// Props: images (one for each stop), title, items ({label, value}: the stop and its time). times: each stop.
import {piece} from '../../kit.js';

export const meta = {duration: 4.8, live: true, says: true};
export const defaults = {images: [], title: 'One day in the old town', items: [{label: 'Breakfast', value: '9:00'}, {label: 'Museum', value: '11:00'}, {label: 'Roof', value: '18:30'}]};

export const mount = piece(defaults, {beats: [.5, 1.5, 2.5, 3.3], draw(k, {title, items}, t) {
  const {is, scene, heading, low, shown, tag, pop, line, mark, K, W, Y, P, H, C, curve, D, on, badge, sign, part, glide, big, range} = k, list = items.slice(0, 4), n = list.length, top = low(title) + 26, step = (480 - top) / n, h = Math.min(96, step - 8), at = i => [i % 2 ? 236 : 124, top + step * (i + .42)], a = [.5, 1.5, 2.5, 3.3];
  const way = range(n).flatMap(i => i < n - 1 ? range(18).map(j => { const q = j / 18, [x, y] = at(i), [X, Q] = at(i + 1), side = i % 2 ? 60 : -60; return [k.mix(x, X, glide(q)) + Math.sin(q * Math.PI) * -side * .7, k.mix(y, Q, q)]; }) : [at(i)]), q = list.reduce((s, _, i) => i < n - 1 ? s + glide(part(t, a[i] + .3, .7)) / (n - 1) : s, 0);
  return scene(t, {cy: 330, f: is(C, C), calm: true}) + heading(t, title) + line(way, K, 13, q) + line(way, is(W, W, H, P), 6, q, {dash: [12, 9]}) + list.map((o, i) => { const [x, y] = at(i), left = i % 2, px = left ? 200 : 30; return pop(t, a[i], x, y, shown(i, px, y - h / 2, 130, h, {turn: is(left ? 3 : -3, 0, left ? 2 : -2, 0)}) + tag(left ? 114 : 244, y - 34, o.value, 27, {face: big, f: Y, room: 130}) + tag(left ? 112 : 246, y + 8, o.label, 20, {room: 150})); }).join('');
}});
