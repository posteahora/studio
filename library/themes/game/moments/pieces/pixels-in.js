// The speaker comes in out of large squares that grow small until the picture is whole. For the first second and for "I will show myself".
// Props: word (one or two words). times: when it is said.
import {shared} from '../../parts.js';

export const meta = {duration: 3, live: true, opens: true, says: true};
export const defaults = {word: 'Ready?'};

export const mount = shared(defaults, {beats: [.5], draw(k, {word}, t, {left}) {
  const {live, squares, enter, said, fs, over, Y, bye} = k, u = [72, 48, 36, 24, 18, 12, 8][Math.floor(t / .13)];
  return (u ? squares(u) : live()) + bye(left, enter(t, .5, said(180, 408, word, fs(40), {f: Y, h: 66}), {y: 440})) + (t < .95 ? over() : '');
}}, {shot: true, stands: 3});
