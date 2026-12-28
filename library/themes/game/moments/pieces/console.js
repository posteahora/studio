// The shot turns out to be playing on a small console, and the words stand under it. For "imagine", for a joke, for stepping back.
// Props: words (a short line). times: when it is said.
import {shared} from '../../parts.js';

export const meta = {duration: 4, live: true, opens: true, says: true};
export const defaults = {words: 'Look at it from outside'};

export const mount = shared(defaults, {beats: [1.2], draw(k, {words}, t, {left}) {
  const {scene, over, me, R, O, N, N2, W, Y, H, S, L, L2, lit, shaded, stay, mix, g, lines, X, is, slide, bye, blink, clip, look} = k, q = stay(t, .1, .8, left), [x, y, w, h] = k.room([94, 132, 172, 156], q), body = is(L, Y, S, W, N2), dark = shaded(body), o = Math.max(0, (q - .25) / .75), push = blink(t, 2.4);
  return scene(t, {calm: true}) + g({at: [180, 210], s: mix(2.6, 1, q), o: Math.min(1, q * 3)}, R(66, 100, 228, 296, N, 26) + R(72, 106, 216, 284, dark, 21) + R(72, 106, 216, 276, body, 21) + R(82, 118, 196, 186, N, 12) + R(104, 326, 14, 42, N, 2) + R(90, 340, 42, 14, N, 2) + O(262, 334 + (push ? 2 : 0), 13, N) + O(262, 332 + (push ? 2 : 0), 10, H) + O(230, 358, 13, N) + O(230, 356, 10, H) + R(158, 372, 20, 6, N, 3) + R(184, 372, 20, 6, N, 3)) + me(x, y, w, h, q, 0) + (look === 'arcade' ? '' : '') + bye(left, slide(t, 1.2, 0, 30, lines(X, 180, 446, words, is(23, 42, 23, 34, 42), W, {a: 'middle', room: 304, most: 2, e: 5}))) + over();
}}, {shot: true, stands: 4});
