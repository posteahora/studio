// A round of three or four steps that feeds itself: a coin runs along it again and again. A full screen.
// Props: title, items (three or four short names), label (what the round gives, in its middle; may be left out). times: when each step is said.
import {shared} from '../../parts.js';

export const meta = {duration: 4.4, live: true, opens: true, says: true};
export const defaults = {title: 'How a channel grows', items: ['Film', 'Post', 'Read comments', 'Fix one thing'], label: 'every week'};
const AT = [.4, 1, 1.6, 2.2];

export const mount = shared(defaults, {beats: AT, draw(k, {title, items, label}, t) {
  const {scene, over, heading, D, N, W, Y, S, H, G, Q, badge, note, low, look, part, ease, along, pop, prize, is, F, lengthOf, enter, said, fs, range, g, B, slide, lines, X} = k, list = items.slice(0, 4), n = Math.max(2, list.length), y1 = low(title) + 104, y2 = 428, [l, r] = [92, 268], pts = n === 4 ? [[l, y1], [r, y1], [r, y2], [l, y2]] : n === 3 ? [[180, y1], [r, y2], [l, y2]] : [[180, y1], [180, y2]], ring = [...pts, pts[0]], all = lengthOf(ring);
  const reach = list.reduce((q, _, i) => q + ease(t, i < n - 1 ? AT[i + 1] - .4 : AT[n - 1] + .3, .4) * Math.hypot(ring[i + 1][0] - ring[i][0], ring[i + 1][1] - ring[i][1]) / all, 0), end = AT[n - 1] + .8, run = t > end ? ((t - end) * .34) % 1 : 0, dash = is({}, {dash: [11, 11]}, {dash: [8, 6]}, {}, {});
  const heads = ring.slice(1).map((p, i) => { const a = ring[i], q = [a[0] + (p[0] - a[0]) * .5, a[1] + (p[1] - a[1]) * .5], turn = Math.atan2(p[1] - a[1], p[0] - a[0]) * 180 / Math.PI; return pop(t, i < n - 1 ? AT[i + 1] - .1 : AT[n - 1] + .6, q[0], q[1], g({at: q, turn}, F([[q[0] - 9, q[1] - 13], [q[0] + 13, q[1]], [q[0] - 9, q[1] + 13]], W, {stroke: N, sw: 7, under: true}))); }).join('');
  return scene(t, {calm: true}) + heading(t, title) + D(ring, N, 17, reach, {o: look === 'quest' ? 0 : .85, cap: 'round'}) + D(ring, look === 'quest' ? B : Y, 8, reach, dash) + heads + list.map((s, i) => { const [x, y] = pts[i]; return pop(t, AT[i], x, y, badge(x, y, 24, i + 1, [S, H, G, Y][i])) + pop(t, AT[i] + .1, x, y + 50, note(x, y < y2 ? y - 36 : y + 52, s, 21, W, {a: 'middle', fit: n === 2 ? 290 : 2 * Math.min(x - 14, 346 - x)})); }).join('') + (label && n === 3 ? slide(t, end - .1, 0, 20, lines(X, 180, (y1 + y2) / 2 + 34, label, fs(22), Y, {a: 'middle', room: 104, most: 2, e: 5})) : label && n > 3 ? enter(t, end - .1, said(180, (y1 + y2) / 2 - 16, label, fs(24), {f: Y, room: 146}), {y: (y1 + y2) / 2}) : '') + (t > end ? prize(...along(ring, run), 1, t) : '') + over();
}});
