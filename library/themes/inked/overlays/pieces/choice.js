// A question with two answers for the viewers. Under the face.
// Props: question, answers (two).
import {piece} from '../../kit.js';

export const meta = {duration: 3.6, live: true, over: true};
export const defaults = {question: 'Do you film yourself?', answers: ['Yes', 'Not yet']};

export const mount = piece(defaults, {draw(k, {question, answers}, t, {left}) {
  const {is, tag, thrown, bye, big, Y, C, P, W, K, on} = k;
  return bye(left, thrown(t, .1, tag(180, 378, question, 25)) + answers.slice(0, 2).map((s, i) => thrown(t, .4 + i * .18, tag(i ? 262 : 98, 432, s, 31, {face: big, f: i ? is(W, W, W, W) : is(Y, Y, Y, P), room: 150, w: 146, h: 54}), {dx: i ? 360 : -360})).join(''));
}});
