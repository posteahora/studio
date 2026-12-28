// Where it is: a pin that drops, the name and the address. Under the face, or over the head with top: true.
// Props: name, address, top.
import {piece} from '../../kit.js';

export const meta = {duration: 3.2, live: true, over: true};
export const defaults = {name: 'Studio Norte', address: 'Calle Belgrano, 214', top: false};

export const mount = piece(defaults, {draw(k, {name, address, top}, t, {left}) {
  const {is, tag, thrown, slam, drop, bye, path, O, oval, big, K, W, Y, P, A, g, sparks} = k, y = top ? 104 : 398;
  return bye(left, thrown(t, .25, tag(204, y, name, 31, {face: big, f: is(Y, Y, Y, W), room: 244}), {dx: 360}) + thrown(t, .4, tag(204, y + 52, address, 19, {f: is(K, A, W, K), room: 244}), {dx: 360}) + drop(t, .05, oval(54, y + 82, 20, 6, K, .5) + g({x: 54, y: y + 80}, g({x: 5, y: 3}, path('M0 0C-34 -38 -26 -78 0 -78S34 -38 0 0Z', K)) + path('M0 0C-34 -38 -26 -78 0 -78S34 -38 0 0Z', P, {stroke: K, sw: 6}) + O(0, -48, 11, W, {stroke: K, sw: 4})), {far: top ? 200 : 500}) + sparks(t, .32, 54, y + 78, 24, 8, is(W, W, K, K)));
}});
