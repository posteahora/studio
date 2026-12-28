// Two to four things and what comes out of them, each in a panel. A full screen.
// Props: images (one for each thing, then the result), title, items (one word or two each), result. times: each thing, then the result.
import {piece} from '../../kit.js';

export const meta = {duration: 4.8, live: true, says: true};
export const defaults = {images: [], title: 'Three things and a dessert', items: ['Berries', 'Cream', 'Biscuit'], result: 'Ready in 10 minutes'};

export const mount = piece(defaults, {beats: [.4, .9, 1.4, 1.9, 2.8], draw(k, {title, items, result}, t) {
  const {scene, heading, low, shown, tag, slam, thrown, pop, is, K, W, Y, C, P, g, sign, badge, quake, part, burst, starry, sparks} = k, list = items.slice(0, 4), n = list.length, top = low(title) + 22, gap = 14, w = (304 - gap * (n - 1)) / n, h = Math.min(104, w * 1.1), a = [.4, .9, 1.4, 1.9], end = 2.8, y2 = top + h + 48, h2 = 490 - y2 - 14;
  return scene(t, {cy: 350, f: is(C, C)}) + heading(t, title) + list.map((s, i) => { const x = 28 + i * (w + gap); return pop(t, a[i], x + w / 2, top + h / 2, shown(i, x, top, w, h, {turn: is(i % 2 ? 2 : -3, 0, i % 2 ? 2 : -2, 0)}) + tag(x + w / 2, top + h - 10, s, 16, {room: w + 8, turn: is(-3, 0, -1, -4)})) + (i ? pop(t, a[i] + .1, x - gap / 2, top + h * .42, badge(x - gap / 2, top + h * .42, 13, (X, Q, r) => sign('plus', X, Q, 13, k.on(is(Y, Y, Y, P)), 4.5))) : ''); }).join('')
    + g(quake(t, end + .2), slam(t, end, 180, y2 + h2 / 2, shown(n, 48, y2, 264, h2, {z: 1.02 + .05 * part(t, end, 2), turn: is(-2, 0, 1, 0)})) + sparks(t, end + .2, 180, y2 + h2 / 2, 140, 14)) + slam(t, end + .3, 180, 478, tag(180, 452, result, 25, {f: is(P, Y, Y, P)}));
}});
