// Which step this is and what it is, over the head.
// Props: number, of, text (two to four words).
import {piece} from '../../kit.js';

export const meta = {duration: 3, live: true, over: true, person: true};
export const defaults = {number: 2, of: 4, text: 'Film near a window'};

export const mount = piece(defaults, {draw(k, {number, of, text}, t, {left}) {
  const {is, badge, tag, tagWide, slam, thrown, bye, Y, P, K, W, range, F, pop, slant, sized, loud, small, blend, big} = k, n = Math.min(8, of), z = Math.min(26, sized(loud(text), 25, 214, small)), w = tagWide(text, z), x = 206;
  return bye(left, thrown(t, .2, tag(x, 114, text, z, {h: 48, room: 260})) + slam(t, .08, x - w / 2 - 24, 138, badge(x - w / 2 - 24, 138 + is(5, 0, 2, 8), 31, number, Y)) + range(n).map(i => pop(t, .5 + i * .06, 180 + (i - (n - 1) / 2) * 34, 186, F(slant(180 + (i - (n - 1) / 2) * 34 - 13, 180, 26, 12, 3), i < number ? is(Y, Y, Y, P) : W, {stroke: K, sw: 3.4}))).join(''));
}});
