// What used to take long now takes little. Under the face.
// Props: from, to, label. times: the second time.
import {piece} from '../../kit.js';

export const meta = {duration: 3.4, live: true, over: true};
export const defaults = {from: '3 h', to: '20 min', label: 'per reel'};

export const mount = piece(defaults, {beats: [.9], draw(k, {from, to, label}, t, {left}) {
  const {is, tag, tagWide, slam, thrown, bye, big, O, line, mark, K, W, Y, P, ease, PI, sign, burst, T, mid, on} = k, q = ease(t, .4, .55), x = 70, y = 438, r = 38, a = -PI / 2 + 2 * PI * (1 - .84 * q);
  return bye(left, slam(t, .1, x, y, O(x + 4, y + 5, r, K) + O(x, y, r, W, {stroke: K, sw: 6}) + mark(c => { c.fillStyle = is(Y, Y, Y, P); c.beginPath(); c.moveTo(x, y); c.arc(x, y, r - 5, -PI / 2, a); c.fill(); }) + line([[x, y], [x + 26 * Math.cos(a), y + 26 * Math.sin(a)]], K, 6, 1, {cap: 'round'}) + line([[x, y], [x, y - 28]], K, 5, 1, {cap: 'round'}) + O(x, y, 5, K)) + thrown(t, .25, tag(142, 386, from, 27, {face: big, f: W, c: K, room: 84}), {dx: 360}) + line([[112, 414], [172, 402]], P, 7, ease(t, .6, .2)) + slam(t, .9, 244, 430, burst(254, 432, 74, 44, is(Y, Y, Y, P), {n: 17, seed: 6}) + T(254, 432 + mid(36), to, 36, on(is(Y, Y, Y, P)), {a: 'middle', fit: 108})) + slam(t, 1.2, 230, 480, tag(230, 466, label, 18, {room: 190})));
}});
