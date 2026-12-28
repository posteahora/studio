// A figure that counts up over the head.
// Props: value, label (one to three words). times: when it is said.
import {countUp, piece} from '../../kit.js';

export const meta = {duration: 3, live: true, over: true, person: true};
export const defaults = {value: '+38', label: 'clients'};

export const mount = piece(defaults, {beats: [.15], draw(k, {value, label}, t, {left}) {
  const {is, look, shout, tag, slam, bye, sparks, g, burst, W, Y, K, P, C, quake, part, soft, T, plate, wide} = k, y = 122, s = countUp(value, soft(part(t, .15, .8)));
  return bye(left, g(quake(t, .35, 5), slam(t, .15, 180, y, (look === 'half' || look === 'novel' ? burst(180, y, 116, 56, look === 'novel' ? W : Y, {n: 17, seed: 7}) + T(180, y + 24, s, 70, is(K, k.H, K, K), {a: 'middle', fit: 160}) : g({x: 180, y, turn: -6}, shout(0, 30, s, 98, Y, {a: 'middle', fit: 280})))) + sparks(t, .35, 180, y, 116, 12, is(W, K, K, P))) + slam(t, .6, 180, 178, tag(180, 162, label, 22)));
}});
