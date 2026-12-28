// A message that has just come, over the head.
// Props: images (one, may be left out), name, text.
import {piece} from '../../kit.js';

export const meta = {duration: 3.2, live: true, over: true, person: true};
export const defaults = {images: [], name: 'New order', text: 'Lemon cake for Saturday'};

export const mount = piece(defaults, {draw(k, {name, text}, t, {left}) {
  const {is, plate, shown, badge, sign, T, M, thrown, bye, g, quake, K, W, Y, P, A, H, on, slam, sparks, mid} = k, x = -92;
  return bye(left, thrown(t, .1, g({x: 180, y: 136, turn: is(-1.5, 0, -1, -2) + (t > .5 && t < .9 ? Math.sin(t * 50) * 1.6 : 0)}, plate(-152, -38, 304, 76, is(K, A, W, W)) + (k.pictures ? shown(0, -142, -28, 56, 56, {slope: 0}) : badge(-114, 0, 24, (X, Q) => sign('bell', X, Q, 25, on(is(Y, Y, Y, P))))) + T(-74, -4, name, 25, is(Y, H, H, P), {fit: 210}) + M(-74, 23, text, 20, is(W, K, K, K), {fit: 212})), {dx: 0, dy: -260}) + slam(t, .55, 324, 100, badge(322, 102, 16, 1, P)));
}});
