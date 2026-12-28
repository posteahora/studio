// From one figure to another with an arrow that climbs. Under the face.
// Props: from, to, label. times: the second figure.
import {piece} from '../../kit.js';

export const meta = {duration: 3.4, live: true, over: true};
export const defaults = {from: '4', to: '26', label: 'orders a week'};

export const mount = piece(defaults, {beats: [.9], draw(k, {from, to, label}, t, {left}) {
  const {is, tag, slam, thrown, bye, big, line, F, along, ease, K, W, Y, P, C, shout, sparks, g} = k, q = ease(t, .4, .5), way = [[104, 448], [146, 434], [168, 442], [218, 398]], [x, y] = along(way, q);
  return bye(left, thrown(t, .1, tag(68, 422, from, 40, {face: big, f: W, c: K, room: 96})) + line(way, K, 20, q, {cap: 'round'}) + (q > .05 ? g({x, y, turn: -42}, F([[-6, -24], [26, 0], [-6, 24]], K)) : '') + line(way, is(Y, Y, Y, P), 11, q, {cap: 'round'}) + (q > .05 ? g({x, y, turn: -42}, F([[-2, -15], [17, 0], [-2, 15]], is(Y, Y, Y, P))) : '') + slam(t, .9, 274, 396, g({x: 278, y: 420, turn: is(-5, 0, -2, -5)}, shout(0, 0, to, 78, Y, {a: 'middle', fit: 116}))) + sparks(t, 1.1, 276, 394, 60, 11, is(W, W, K, K)) + slam(t, 1.2, 180, 474, tag(180, 458, label, 20)));
}});
