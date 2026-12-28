// A walk or a trip: three or four stops on one way, each with its picture, name and time. A full screen.
// Props: title, items [{label, value}] (value: the time or how to get there; may be empty), images (one for each). times: when each stop is said.
import {shared} from '../../parts.js';

export const meta = {duration: 4.8, live: true, says: true};
export const defaults = {title: 'One day in the old town', items: [{label: 'Breakfast', value: '9:00'}, {label: 'Museum', value: '11:00'}, {label: 'Roof', value: '18:30'}], images: []};
const AT = [.4, 1.2, 2, 2.8];

export const mount = shared(defaults, {beats: AT, draw(k, {title, items}, t) {
  const {scene, streets, g, R, N, W, Y, S, B, D, along, shown, X, T, note, fs, low, pop, ease, prize, badge, is, look, arrow, lengthOf, parchment, field} = k, list = items.slice(0, 4), n = Math.max(1, list.length), y0 = low(title) + 28, step = (494 - y0) / n, h = Math.min(104, step - 16), w = Math.min(128, h * 1.35), mid = i => y0 + step * i + h / 2, side = i => i % 2 ? 332 - w : 28, edge = i => i % 2 ? 332 - w / 2 : 28 + w / 2, way = list.flatMap((_, i) => i ? [[edge(i - 1), mid(i) - step / 2], [edge(i), mid(i) - step / 2], [edge(i), mid(i)]] : [[edge(0), mid(0)]]), all = Math.max(1, lengthOf(way)), upTo = i => lengthOf(way.slice(0, i * 3 + 1)) / all, q = n < 2 ? 1 : list.reduce((a, _, i) => i ? a + ease(t, AT[i] - .4, .42) * (upTo(i) - upTo(i - 1)) : a, 0), dash = look === 'quest' ? {dash: [11, 9]} : {};
  return scene(t, {calm: true}) + k.heading(t, title) + D(way, N, 17, q, {o: look === 'quest' ? 0 : .85}) + D(way, look === 'quest' ? B : Y, 8, q, dash) + list.map((e, i) => { const x = side(i), y = mid(i) - h / 2, right = i % 2, tx = right ? x - 14 : x + w + 14, o = {a: right ? 'end' : 'start', fit: 304 - w - 18}; return pop(t, AT[i], edge(i), mid(i), shown(i, x, y, w, h, 1.15)) + pop(t, AT[i] + .12, right ? x + 2 : x + w - 2, y + 4, badge(right ? x + 2 : x + w - 2, y + 4, 12, i + 1, Y)) + pop(t, AT[i] + .15, tx, mid(i), X(tx, y + h * .42 + 4, e.label, fs(27), W, {...o, e: 5}) + note(tx, y + h * .42 + 30, e.value, 20, look === 'mobile' || look === 'quest' ? W : Y, o)); }).join('') + k.over();
}});
