// What the speaker thinks but does not say, in a cloud over the shoulder.
// Props: text (two to six words). times: when it is thought.
import {piece} from '../../kit.js';

export const meta = {duration: 3, live: true, over: true, person: true, says: true};
export const defaults = {text: 'And where is the money?'};

export const mount = piece(defaults, {beats: [.1], draw(k, {text}, t, {left}) {
  const {thought, wrap, small, words, mid, pop, bye, W, K, g} = k, w = wrap(text, 23, 176, 2, small);
  return bye(left, pop(t, .1, 220, 190, g({y: Math.sin(t * 2) * 3}, thought(212, 124, 118, 40, 262, 214) + w.rows.map((r, i) => words(small, 212, 124 + (i - (w.rows.length - 1) / 2) * w.size * 1.08 + mid(w.size), r, w.size, K, {a: 'middle', fit: 190})).join(''))));
}});
