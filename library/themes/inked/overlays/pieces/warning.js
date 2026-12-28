// What not to do, in a burst that shakes. Under the face.
// Props: title (a word), text (three to seven words).
import {piece} from '../../kit.js';

export const meta = {duration: 3.4, live: true, over: true};
export const defaults = {title: 'Careful', text: 'One long shot loses half of them'};

export const mount = piece(defaults, {draw(k, {title, text}, t, {left}) {
  const {is, plate, wrap, small, words, thrown, slam, tag, bye, big, K, W, A, Y, P, g, quake, F, T, mid, on, sparks} = k, w = wrap(text, 24, 210, 2, small);
  return bye(left, g(quake(t, .3, 8), thrown(t, .1, g({x: 180, y: 434, turn: is(-2, 0, -1, -2.5)}, plate(-152, -40, 304, 80, is(K, A, W, W)) + w.rows.map((r, i) => words(small, 38, 8 + (i - (w.rows.length - 1) / 2) * w.size * 1.1 + w.size * .32, r, w.size, is(W, K, K, K), {a: 'middle', fit: 216})).join(''))) + slam(t, .3, 70, 426, g({x: 72, y: 430, turn: -8}, F([[4, -46], [52, 40], [-44, 40]], K) + F([[0, -50], [48, 36], [-48, 36]], is(P, Y, Y, P), {stroke: K, sw: 6}) + T(0, 26, '!', 54, on(is(P, Y, Y, P)), {a: 'middle', fit: 40}))) + slam(t, .5, 214, 390, tag(218, 372, title, 24, {face: big, f: is(Y, P, P, K), room: 190}))));
}});
