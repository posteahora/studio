// Two things against each other; the one you pick wins. Under the face.
// Props: names (two), pick (1 or 2, 0 for neither). times: the pick.
import {piece} from '../../kit.js';

export const meta = {duration: 3.2, live: true, over: true};
export const defaults = {names: ['Photo', 'Reel'], pick: 2};

export const mount = piece(defaults, {beats: [1], draw(k, {names, pick}, t, {left}) {
  const {is, tag, thrown, slam, bye, big, burst, T, mid, Y, W, K, P, C, on, g, part, sparks} = k, q = pick ? part(t, 1, .3) : 0;
  return bye(left, names.slice(0, 2).map((s, i) => { const x = i ? 262 : 98, y = i ? 440 : 416, won = pick === i + 1; return g({at: [x, y], s: 1 + (won ? .12 : -.12) * q, o: won ? 1 : 1 - .35 * q}, thrown(t, .1 + i * .12, tag(x, y - 32, s, 38, {face: big, f: won && q > 0 ? is(Y, Y, Y, P) : is(i ? P : C, W, W, W), room: 156, w: 152, h: 62}), {dx: i ? 360 : -360})); }).join('') + slam(t, .4, 180, 428, burst(180, 428, 36, 32, is(W, Y, Y, K), {n: 11, w: 4, drop: 3}) + T(180, 428 + mid(22), 'VS', 22, on(is(W, Y, Y, K)), {a: 'middle', fit: 40})) + (pick ? sparks(t, 1.1, pick === 1 ? 98 : 262, pick === 1 ? 416 : 440, 92, 12, is(W, W, K, K)) : ''));
}});
