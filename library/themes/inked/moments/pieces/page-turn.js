// Pages of a comic turn one after the other, a picture of the user's on each, the speaker below in a corner. A full screen.
// Props: images (three or four), title, items (a line for each page, may be left out). times: each page.
import {piece} from '../../kit.js';

export const meta = {duration: 4.4, live: true, opens: true, shot: true, person: true, says: true};
export const defaults = {images: [], title: 'How it went', items: ['Monday', 'Wednesday', 'Friday']};

export const mount = piece(defaults, {beats: [.2, 1.3, 2.4, 3.4], draw(k, {title, items}, t) {
  const {is, look, scene, heading, low, art, pane, box, F, R, K, W, A, Y, C, P, g, range, part, glide, tag, slam, hero, line, dots, blend, big, clip} = k, n = Math.min(4, Math.max(2, items.length || k.pictures)), top = low(title) + 26, x = 52, w = 256, h = 236, a = i => .2 + i * 1.1;
  const sheet = i => R(x, top, w, h, is(W, A, W, W)) + pane(box(x + 12, top + 12, w - 24, h - 24), art(i, x + 12, top + 12, w - 24, h - 24, 1.03 + .05 * part(t, a(i) - .3, 2)), 4) + F(box(x, top, w, h), null, {stroke: K, sw: 5}) + (items[i] ? tag(x + w / 2, top + h - 50, items[i], 25, {face: big, f: is(Y, Y, Y, P), room: 220}) : '');
  return scene(t, {cy: top + h / 2, calm: true, f: is(C, C)}) + heading(t, title) + g({x: 8, y: 10}, F(box(x, top, w, h), K, {o: is(1, 1, .3, 1)})) + [7, 4].map(d => F(box(x + d, top + d, w, h), W, {stroke: K, sw: 3})).join('') + range(n).reverse().map(i => { const q = i === n - 1 ? 0 : glide(part(t, a(i + 1) - .3, .5)); if (q >= 1 || (i > 0 && t < a(i) - .35)) return ''; return q <= 0 ? sheet(i) : g({at: [x, top], sx: Math.max(.001, 1 - q), sy: 1 + .1 * Math.sin(q * Math.PI)}, sheet(i) + R(x, top, w, h, K, 0, .3 * q)); }).join('') + line([[x, top + 6], [x, top + h - 6]], K, 8) + hero(-96, 300 * (1 - glide(part(t, .1, .5))), .52, {edge: 4});
}}, {shot: true});
