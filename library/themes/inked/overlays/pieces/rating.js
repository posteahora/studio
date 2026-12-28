// What clients give: stars and how many of them, over the head.
// Props: value, of, label.
import {piece} from '../../kit.js';

export const meta = {duration: 3.2, live: true, over: true, person: true};
export const defaults = {value: '4.9', of: 5, label: '312 reviews'};

export const mount = piece(defaults, {draw(k, {value, of, label}, t, {left}) {
  const {is, plate, starry, pop, slam, T, K, W, Y, P, A, range, tag, bye, blend, g, big, on, poly, F, H} = k, n = Math.min(5, of), full = parseFloat(String(value).replace(',', '.')) || n, dark = is(true, false, false, false);
  return bye(left, slam(t, .1, 180, 136, g({x: 180, y: 136, turn: is(-2.5, 0, -1.2, -3)}, plate(-152, -30, 304, 60, is(K, A, W, W)) + T(-136, 16, value, 44, is(Y, H, H, P), {fit: 86}))) + range(n).map(i => { const x = 156 + i * 37, y = 136 - (x - 180) * is(.044, 0, .02, .052); return pop(t, .35 + i * .1, x, y, starry(x, y, 16, i + .3 < full ? is(Y, Y, Y, P) : blend(W, K, .25), 3.4)); }).join('') + slam(t, .95, 180, 190, tag(180, 176, label, 20, {f: is(W, Y, Y, K)})));
}});
