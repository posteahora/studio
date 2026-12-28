// The speaker argues with themselves: the same face twice, one side each, a balloon for both. A full screen.
// Props: one, two (short lines). times: each line.
import {piece} from '../../kit.js';

export const meta = {duration: 4, live: true, opens: true, shot: true, person: true, says: true};
export const defaults = {one: 'Buy a camera first', two: 'Film today'};

export const mount = piece(defaults, {beats: [.4, 1.6], draw(k, {one, two}, t) {
  const {is, look, R, F, poly, g, W, K, C, Y, P, D, A, rays, blend, focus, hatch, dots, hero, line, balloon, burst, wrap, words, small, big, mid, pop, slam, caps, on, thrown} = k, cut = [[212, -9], [148, 649]], side = (pts, m) => poly(pts, m), left = [[-9, -9], cut[0], cut[1], [-9, 649]], right = [cut[0], [369, -9], [369, 649], cut[1]], a = wrap(one, 23, 128, 3, small), b = wrap(caps(two), 32, 130, 2);
  const pair = (dx, flip) => flip ? g({at: [180, 0], sx: -1, sy: 1}, hero(-dx, 100, .8, {edge: 5})) : hero(dx, 100, .8, {edge: 5});
  return side(left, R(0, 0, 360, 640, is(D, D, blend(C, W, .3), K)) + (look === 'manga' ? k.hatch(0, 0, 360, 640, W, 12, 1.4, .5) : dots(blend(is(D, D, C, D), C, .5), 300, 340, 0, 6)) + pair(-92, true)) + side(right, is(rays(270, 300, Y, blend(Y, W, .5), t), rays(270, 300, C, blend(C, W, .3), t), rays(270, 300, Y, blend(Y, W, .5), t), R(0, 0, 360, 640, W) + focus(270, 320, 90, 150, 70, K, t, .024)) + pair(92, false)) + line(cut, W, 15) + line(cut.map(([x, y]) => [x + 8, y]), K, 5) + line(cut.map(([x, y]) => [x - 8, y]), K, 5)
    + pop(t, .4, 90, 190, balloon(97, 140, 86, 30 + a.rows.length * 13, 104, 140 + 66 + a.rows.length * 13, W) + a.rows.map((r, i) => words(small, 97, 140 + (i - (a.rows.length - 1) / 2) * a.size * 1.08 + mid(a.size), r, a.size, K, {a: 'middle', fit: 140})).join('')) + slam(t, 1.6, 268, 150, burst(266, 148, 92, 26 + b.rows.length * 19, is(P, Y, P, P), {n: 17, seed: 3}) + b.rows.map((r, i) => words(big, 266, 148 + (i - (b.rows.length - 1) / 2) * b.size * 1.04 + mid(b.size), r, b.size, on(is(P, Y, P, P)), {a: 'middle', fit: 140})).join(''));
}}, {shot: true});
