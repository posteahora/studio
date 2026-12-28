// A loud word drawn beside the head: Boom, Click, Ta-da. A short accent on something said.
// Props: word, side (left or right). times: when it sounds.
import {piece} from '../../kit.js';

export const meta = {duration: 1.6, live: true, over: true, person: true, says: true};
export const defaults = {word: 'Boom', side: 'right'};

export const mount = piece(defaults, {beats: [.05], draw(k, {word, side}, t, {left}) {
  const {is, burst, block, edged, caps, slam, sparks, g, quake, bye, Y, P, W, K, focus, T, mid} = k, right = side !== 'left', x = right ? 256 : 104, y = 142, s = is(caps(word), `${word}!`, `${word}!`, `${word}!`);
  return bye(left, g(quake(t, .25, 10), slam(t, .05, x, y, burst(x, y, 96, 62, is(Y, Y, Y, W), {n: 15, seed: 11}) + g({x, y, turn: right ? 7 : -7}, is(() => block(0, 18, s, 56, P, {side: W, a: 'middle', fit: 150, n: 6}), () => edged(0, 18, s, 50, P, {a: 'middle', fit: 146}), () => T(0, 18, s, 50, K, {a: 'middle', fit: 146}), () => edged(0, 16, s, 46, P, {a: 'middle', fit: 150}))()))) + sparks(t, .22, x, y, 100, 14, is(W, W, K, K)));
}});
