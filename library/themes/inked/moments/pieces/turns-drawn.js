// The shot turns into a drawing along a slanted edge, holds with one loud word and turns back. The speaker keeps talking.
// Props: word (one or two words). times: when the word is said.
import {piece} from '../../kit.js';

export const meta = {duration: 3.4, live: true, opens: true, shot: true, person: true, says: true};
export const defaults = {word: 'Wait'};

export const mount = piece(defaults, {beats: [.6], draw(k, {word}, t, {left}) {
  const {is, live, shotDrawn, opened, part, line, K, W, Y, A, C, P, R, glide, clamp, slam, burst, block, edged, caps, T, g, dots, blend, hero, focus, quake, art, rays, mark, sparks} = k, q = left < .55 ? clamp((left - .05) / .45) : part(t, .1, .45), e = glide(q), X = -60 + 480 * e, x = 256, y = 146;
  const world = is(() => rays(180, 330, Y, blend(Y, W, .5), t) + dots(blend(Y, P, .5), 380, 270, 0, 6) + hero(0, 0, 1, {edge: 5}), () => shotDrawn() + dots(k.deep, 0, 260, 5, 0, {p: 12}), () => shotDrawn(), () => R(0, 0, 360, 640, W) + focus(180, 290, 160, 210, 100, K, t, .018) + hero(0, 0, 1, {edge: 6}))();
  return live() + opened(q, world, {}) + (q > 0 && q < 1 ? line([[X + 30, -9], [X - 30, 649]], W, 13) + line([[X + 36, -9], [X - 24, 649]], K, 4) : '') + (left > .5 ? g(quake(t, .75, 9), slam(t, .6, x, y, burst(x, y, 94, 58, is(P, Y, Y, K), {n: 15, seed: 12}) + g({x, y, turn: 6}, is(block, edged, T, edged)(0, 17, is(caps(word), `${word}!`, `${word}!`, `${word}!`), 48, is(Y, W, K, P), {a: 'middle', fit: 148, ...is({side: K, n: 5}, {}, {}, {e: 0.1, edge: K})}))) + sparks(t, .78, x, y, 98, 13, is(K, W, K, K))) : '');
}}, {shot: true});
