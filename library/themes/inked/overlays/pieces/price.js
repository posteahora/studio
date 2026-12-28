// A price that drops: the old one is struck out. Under the face.
// Props: name, old (may be left out), price. times: the new price.
import {piece} from '../../kit.js';

export const meta = {duration: 3.4, live: true, over: true};
export const defaults = {name: 'Course for beginners', old: '$120', price: '$79'};

export const mount = piece(defaults, {beats: [.9], draw(k, {name, old, price}, t, {left}) {
  const {is, look, burst, tag, shout, slam, thrown, bye, line, T, K, W, Y, P, big, ease, tagWide, g, sparks, on, black} = k, w = old ? Math.min(140, tagWide(old, 36, big)) : 0, x = 34 + w / 2;
  return bye(left, thrown(t, .1, tag(180, 372, name, 21, {f: is(K, k.A, W, W)})) + (old ? thrown(t, .3, tag(x, 420, old, 36, {face: big, f: W, c: K, room: 140, turn: -4})) + line([[x - w / 2 - 4, 458], [x + w / 2 + 4, 438]], P, 7, ease(t, .75, .25)) : '') + slam(t, .9, old ? 246 : 180, 446, burst(old ? 246 : 180, 446, 92, 54, is(Y, Y, Y, black ? P : Y), {n: 17, seed: 3}) + T(old ? 246 : 180, 446 + k.mid(52), price, 52, is(K, K, K, on(P)), {a: 'middle', fit: 128})) + sparks(t, 1.1, old ? 246 : 180, 446, 96, 11, is(W, W, K, K)));
}});
