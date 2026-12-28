// The thing in the way as a villain with its strength running out. Over the head.
// Props: name, left (how much of it is left, 0 to 1). times: when it is hit.
import {piece} from '../../kit.js';

export const meta = {duration: 3.4, live: true, over: true, person: true};
export const defaults = {name: 'Fear of the camera', left: 0};

export const mount = piece(defaults, {beats: [1], draw(k, {name, left: rest}, t, {left}) {
  const {is, gauge, tag, slam, bye, quake, burst, T, g, Y, P, W, K, part, soft, mix, pop, bolt, big, sparks} = k, q = mix(1, Number(rest) || 0, soft(part(t, 1, .7)));
  return bye(left, g(quake(t, 1, 8), slam(t, .1, 180, 122, tag(180, 98, name, 27, {face: big, f: is(K, k.A, W, K)})) + pop(t, .3, 180, 166, gauge(46, 154, 268, q, {h: 25, colour: P}))) + (t > 1 && t < 1.9 ? slam(t, 1, 180, 166, burst(180 + 40, 166, 46, 40, Y, {n: 13, seed: 8}) + bolt(220, 166, 1.1, W)) : '') + sparks(t, 1, 220, 166, 52, 10, is(W, K, K, P)) + (q < .02 ? slam(t, 1.75, 180, 166, k.sign('check', 180, 167, 26, K, 7)) : ''));
}});
