// The speaker stands in the world of the game, and a sign beside the head says the thought. For the start of a chapter.
// Props: title (up to four words). times: when it is said.
import {shared} from '../../parts.js';

export const meta = {duration: 4, live: true, opens: true, person: true, says: true};
export const defaults = {title: 'World two: the price'};

export const mount = shared(defaults, {beats: [.9], draw(k, {title}, t, {left}) {
  const {live, person, contour, scene, over, clip, stay, clamp, headTop, lines, X, T, W, Y, is, slide, bye, mark, N, look, prize, hash, range, g, R} = k, q = stay(t, .1, .6, left), s = 1 - .14 * q, z = is(27, 48, 26, 42, 54), h = 640 * (1 - q);
  return live() + clip(0, h, 360, 640 - h, scene(t)) + (q > .02 ? contour(look === 'arcade' ? Y : look === 'world' ? Y : W, 5 * q, 0, 0, s) : '') + person(0, 0, s) + bye(left, slide(t, .9, 0, -50, lines(X, 180, 104 + z * .5, title, z, look === 'arcade' ? Y : W, {a: 'middle', room: 316, most: 2, e: 6}))) + over();
}}, {shot: true, stands: 4});
