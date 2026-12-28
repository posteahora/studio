// The picture stops on a mistake, the game asks to go on and counts down, and the speaker starts again. For "I did it wrong, now right".
// Props: title, note (what went wrong), word (written at the new start). times: when it stops, when it starts again.
import {shared} from '../../parts.js';

export const meta = {duration: 4.2, live: true, opens: true, freeze: [.6], says: true};
export const defaults = {title: 'Try again?', note: 'nobody saw the price', word: 'Second try'};

export const mount = shared(defaults, {beats: [.6, 2.6], draw(k, {title, note: small, word}, t, {left}) {
  const {live, over, R, N, W, Y, X, note, fs, squares, part, pop, enter, said, flash, is, bye, lines} = k, on = t < .6 || t > 2.6, n = 3 - Math.min(2, Math.floor((t - .9) / .55));
  return (t > 2.6 && t < 2.82 ? squares(t < 2.72 ? 40 : 18) : live()) + (on ? '' : R(0, 0, 360, 640, N, 0, .46 * part(t, .6, .15)) + pop(t, .7, 180, 150, lines(X, 180, 140, title, is(32, 60, 32, 50, 62), W, {a: 'middle', room: 310, most: 1, e: 6})) + note(180, 180, small, 23, W, {a: 'middle', fit: 310}) + (t > .9 ? X(180, 470, n, fs(110), Y, {a: 'middle', e: 8}) : '')) + flash(t, 2.6, .6) + (t > 2.6 ? bye(left, enter(t, 2.75, said(180, 424, word, fs(30), {f: Y}), {y: 448})) : '') + over();
}}, {shot: true, stands: 4.2, stops: [.6]});
