// Seconds that run: a bomb with a burning fuse, over the head. For exercises and quick tasks.
// Props: value (seconds, counted in real time), label.
import {piece} from '../../kit.js';

export const meta = {duration: 5, live: true, over: true, person: true};
export const defaults = {value: 30, label: 'hold the plank'};

export const mount = piece(defaults, {draw(k, {value, label}, t, {left}) {
  const {is, O, line, along, T, mid, tag, slam, thrown, bye, burst, K, W, Y, P, g, range} = k, now = Math.max(0, Math.ceil(value - t)), q = 1 - .8 * Math.min(1, t / 5), fuse = [[104, 98], [110, 80], [126, 76], [138, 86], [150, 90]], [x, y] = along(fuse, q), beat = 1 + .06 * Math.max(0, 1 - t % 1 * 5);
  return bye(left, slam(t, .1, 92, 136, g({at: [92, 138], s: beat}, O(92, 138, 43, K) + O(92, 138, 43, null, {stroke: W, sw: 3}) + line([[104, 98], [96, 106]], K, 16) + line([[70, 118], [78, 110]], W, 6, 1, {cap: 'round'}) + T(92, 138 + mid(40), now, 40, is(Y, Y, Y, P), {a: 'middle', fit: 70})) + line(fuse, K, 7, q) + line(fuse, W, 2.5, q) + burst(x, y, 13 + 3 * Math.sin(t * 20), 13 + 3 * Math.sin(t * 20), is(Y, Y, Y, P), {n: 8, seed: Math.floor(t * 8), w: 3, drop: 0})) + thrown(t, .3, tag(234, 118, label, 23, {room: 196}), {dx: 360}));
}});
