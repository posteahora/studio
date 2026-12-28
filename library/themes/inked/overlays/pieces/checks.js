// Two or three short things that are true, ticked one by one. Under the face.
// Props: items (one to three words each). times: each of them.
import {piece} from '../../kit.js';

export const meta = {duration: 3.4, live: true, over: true};
export const defaults = {items: ['No ads', 'No team', 'From a phone']};

export const mount = piece(defaults, {beats: [.1, .6, 1.1], draw(k, {items}, t, {left}) {
  const {row, bye, is} = k, list = items.slice(0, 3), n = list.length;
  return bye(left, list.map((s, i) => row(t, .1 + i * .5, is(40 + i * 14, 40, 40 + i % 2 * 10, 58 - i * 10), 486 - (n - i) * 50, is(236, 250, 246, 240), 44, s, {sign: 'check', i: 0, size: 24})).join(''));
}});
