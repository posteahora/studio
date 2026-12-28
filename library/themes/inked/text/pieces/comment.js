// Someone's comment or question in a balloon beside the speaker, to be answered in words. Over the shot.
// Props: name, text (three to nine words). times: when it is read out.
import {piece} from '../../kit.js';

export const meta = {duration: 3.6, live: true, over: true, says: true, person: true};
export const defaults = {name: 'Vera', text: 'And if I have no camera?'};

export const mount = piece(defaults, {beats: [.1], draw(k, {name, text}, t, {left}) {
  const {is, look, words, small, big, wrap, balloon, burst, tag, K, W, Y, C, pop, bye, mid, thought, F, g, slant, outline} = k, w = wrap(text, 27, 250, 3, look === 'cover' || look === 'manga' ? small : small), n = w.rows.length, b = 24 + n * 14, y = 444, sway = Math.sin(t * 1.6) * 1.5;
  return bye(left, pop(t, .1, 180, y, balloon(180, y + sway, 154, b, 74, y + b + 34, W, is(5, 4, 4.5, 5)) + w.rows.map((r, i) => words(small, 180, y + sway + 4 + (i - (n - 1) / 2) * w.size * 1.12 + mid(w.size), r, w.size, K, {a: 'middle', fit: 262})).join('')) + pop(t, .3, 84, y - b, tag(88, y - b - 10 + sway, name, 19, {f: is(Y, Y, Y, k.P), room: 130})));
}});
