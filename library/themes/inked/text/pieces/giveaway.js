// A prize and what to do to win it. A full screen.
// Props: images (one: the prize), title, items (two or three things to do), note (when the winner is named). times: each thing to do.
import {piece} from '../../kit.js';

export const meta = {duration: 4.8, live: true, says: true};
export const defaults = {images: [], title: 'We give one away', items: ['Follow the page', 'Tag a friend', 'Save this reel'], note: 'winner on Friday'};

export const mount = piece(defaults, {beats: [1, 1.7, 2.4], draw(k, {title, items, note}, t) {
  const {is, scene, heading, low, shown, burst, starry, slam, row, tag, C, D, W, Y, P, K, range, pop, g, sparks, focus} = k, y = low(title) + 18, h = 140, list = items.slice(0, 3), top = y + h + 22, hh = Math.min(48, (452 - top) / list.length - 8);
  return scene(t, {cy: y + h / 2, f: is(P, C)}) + slam(t, .25, 180, y + h / 2, burst(180, y + h / 2, 168, h * .66, is(Y, Y, Y, W), {n: 19, seed: 5}) + shown(0, 100, y + 4, 160, h - 8, {turn: is(-3, 0, 2, 0), z: 1.05})) + heading(t, title) + range(4).map(i => pop(t, .5 + i * .1, [46, 316, 34, 326][i], y + [20, 34, h - 6, h - 20][i], starry([46, 316, 34, 326][i], y + [20, 34, h - 6, h - 20][i], 14, i % 2 ? W : P))).join('')
    + list.map((s, i) => row(t, 1 + i * .7, 38, top + i * (hh + 9), 284, hh, s, {sign: i + 1, i, size: 23})).join('') + slam(t, 1 + list.length * .7 + .1, 180, 474, tag(180, 456, note, 19, {f: is(Y, Y, Y, P)}));
}});
