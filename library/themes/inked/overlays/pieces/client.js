// What a client said, in their own balloon. Under the face.
// Props: name, text (three to eight words), stars (0 for none).
import {piece} from '../../kit.js';

export const meta = {duration: 3.6, live: true, over: true};
export const defaults = {name: 'Vera, bakery', text: 'Three orders in the first week', stars: 5};

export const mount = piece(defaults, {draw(k, {name, text, stars}, t, {left}) {
  const {is, balloon, wrap, small, words, mid, pop, tag, starry, range, bye, K, W, Y, P, slam} = k, w = wrap(text, 24, 236, 2, small);
  return bye(left, pop(t, .1, 80, 480, balloon(180, 420, 154, 50, 60, 492) + w.rows.map((r, i) => words(small, 180, 412 + (stars ? 12 : 8) + (i - (w.rows.length - 1) / 2) * w.size * 1.1 + 4, r, w.size, K, {a: 'middle', fit: 250})).join('')) + range(stars).map(i => pop(t, .5 + i * .08, 180 + (i - (stars - 1) / 2) * 27, 374, starry(180 + (i - (stars - 1) / 2) * 27, 374, 14, is(Y, Y, Y, P), 3.4))).join('') + slam(t, .8, 210, 474, tag(216, 458, name, 18, {f: is(Y, Y, Y, K), room: 210})));
}});
