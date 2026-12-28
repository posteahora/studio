// A piece of advice in the box of the narrator. Under the face.
// Props: title (a word), text (four to eight words).
import {piece} from '../../kit.js';

export const meta = {duration: 3.6, live: true, over: true};
export const defaults = {title: 'Tip', text: 'Film by the window: the light is free'};

export const mount = piece(defaults, {draw(k, {title, text}, t, {left}) {
  const {is, plate, wrap, small, words, thrown, slam, tag, bye, big, K, W, A, Y, C, P, g, opened, part, on, dots, blend} = k, w = wrap(text, 25, 264, 2, small), f = is(Y, Y, W, W);
  return bye(left, thrown(t, .1, g({x: 180, y: 436, turn: is(-2, 0, -1, -2.5)}, plate(-152, -40, 304, 80, f) + w.rows.map((r, i) => words(small, 0, 6 + (i - (w.rows.length - 1) / 2) * w.size * 1.1 + w.size * .32, r, w.size, on(f), {a: 'middle', fit: 280})).join(''))) + slam(t, .4, 84, 394, tag(88, 374, title, 24, {face: big, f: is(C, C, Y, P), room: 160})));
}});
