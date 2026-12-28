// How far it is from one place to another. Under the face.
// Props: from, to, value. times: the figure.
import {piece} from '../../kit.js';

export const meta = {duration: 3.4, live: true, over: true};
export const defaults = {from: 'Hotel', to: 'Beach', value: '12 min'};

export const mount = piece(defaults, {beats: [.9], draw(k, {from, to, value}, t, {left}) {
  const {is, tag, thrown, slam, bye, line, along, big, ease, range, O, K, W, Y, P, H, sparks, badge, sign, on} = k, q = ease(t, .4, .7), way = range(25).map(i => [64 + i * 232 / 24, 430 - Math.sin(i / 24 * Math.PI) * 34]), [x, y] = along(way, q);
  return bye(left, line(way, K, 13, q, {cap: 'round'}) + line(way, is(Y, Y, Y, P), 5.5, q, {dash: [12, 9]}) + thrown(t, .1, tag(76, 440, from, 23, {room: 130, turn: 0})) + thrown(t, .25, tag(284, 440, to, 23, {room: 130, turn: 0}), {dx: 360}) + (q > 0 && q < 1 ? badge(x, y, 15, (X, Q) => sign('pin', X, Q, 16, on(P)), P) : '') + slam(t, .9, 180, 400, tag(180, 372, value, 33, {face: big, f: is(Y, Y, Y, P), room: 170})) + sparks(t, 1.05, 180, 398, 70, 10, is(W, W, K, K)));
}});
