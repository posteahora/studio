// Three or four goods with their prices; the best one is marked. A full screen.
// Props: images (one for each), title, items ({label, value}), best (its number, 0 for none). times: each of them, then the best.
import {piece} from '../../kit.js';

export const meta = {duration: 4.6, live: true, says: true};
export const defaults = {images: [], title: 'Pick your box', items: [{label: 'Citrus', value: '$12'}, {label: 'Coffee', value: '$14'}, {label: 'Berries', value: '$15'}, {label: 'Mint', value: '$12'}], best: 3};

export const mount = piece(defaults, {beats: [.4, .8, 1.2, 1.6, 2.8], draw(k, {title, items, best}, t) {
  const {is, scene, heading, low, shown, tag, pop, slam, badge, sign, Y, W, K, P, C, on, sparks, g, burst} = k, list = items.slice(0, 4), n = list.length, top = low(title) + 24, two = n > 3, cols = two ? 2 : 1, rows = Math.ceil(n / cols), gap = 14, w = (304 - gap * (cols - 1)) / cols, h = (486 - top - 20 * (rows - 1)) / rows, a = [.4, .8, 1.2, 1.6], end = 2.8;
  return scene(t, {cy: 320, f: is(C, C)}) + heading(t, title) + list.map((o, i) => { const x = 28 + i % cols * (w + gap), y = top + Math.floor(i / cols) * (h + 20), hot = i === best - 1 && t > end, cx = x + w / 2, cy = y + h / 2; return pop(t, a[i], cx, cy, g({at: [cx, cy], s: hot ? 1.05 : 1, o: best && t > end && !hot ? .75 : 1}, shown(i, x, y, w, h, {turn: is(i % 2 ? 1.6 : -1.6, 0, i % 2 ? 1.4 : -1.4, 0), slope: is(0, 0, 0, 6)}) + tag(x + w * .36, y + h - 24, o.label, 19, {room: w * .66, f: hot ? Y : undefined}) + tag(x + w - 26, y - 6, o.value, 21, {face: k.big, f: is(Y, Y, Y, K), room: 90}))); }).join('') + (best ? slam(t, end, 0, 0, '') + (() => { const i = best - 1, x = 28 + i % cols * (w + gap) + 14, y = top + Math.floor(i / cols) * (h + 20) + 12; return slam(t, end, x, y, badge(x, y, 24, (X, Q) => sign('star', X, Q, 24, on(P)), P)) + sparks(t, end + .15, x, y, 34, 9); })() : '');
}});
