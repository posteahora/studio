// The speaker drawn with a storm of rays behind the back: the turn of the story, the strong moment. The world is ink, a word lands.
// Props: word (one or two words), note. times: the word.
import {piece} from '../../kit.js';

export const meta = {duration: 3, live: true, opens: true, shot: true, person: true, says: true};
export const defaults = {word: 'Level up', note: 'say the price first'};

export const mount = piece(defaults, {beats: [.5], draw(k, {word, note: under}, t) {
  const {is, look, R, F, W, K, C, Y, P, D, A, fan, spikes, contour, hero, slam, tag, g, quake, bolt, pop, range, hash, block, edged, caps, focus, dots, blend, person, live, shotDrawn, thrown, step, part, soft} = k, s = step(t), jag = (r, f, seed) => F(spikes(180, 330, 210 * r, 290 * r, 24, seed + s, .8), f), q = soft(part(t, 0, .4));
  return R(0, 0, 360, 640, is(D, D, C, K)) + jag(1.25 * q, is(P, blend(D, C, .6), blend(C, W, .4), blend(K, P, .55)), 1) + jag(1.02 * q, is(Y, C, W, P), 2) + jag(.84 * q, is(W, W, Y, W), 3) + (look === 'manga' ? focus(180, 330, 172, 236, 60, K, t, .014) : dots(is(P, D, P, K), 420, 230, 0, 7)) + g(quake(t, .05, 6), hero(0, 0, 1, {edge: 6 + 2 * hash(s)})) + [[52, 250], [310, 214], [44, 420], [322, 400]].map(([x, y], i) => pop(t, .3 + i * .1, x, y, g({x, y, turn: [-20, 18, 12, -14][i] + 8 * hash(s + i)}, bolt(0, 0, 1.05, is(W, Y, W, P))))).join('') + g(quake(t, .65, 9), slam(t, .5, 180, 128, g({x: 180, y: 132, turn: is(-6, -2, -3, -7)}, is(block, edged, edged, edged)(0, 14, caps(word), 66, is(Y, Y, Y, P), {a: 'middle', fit: 310})))) + thrown(t, .9, tag(180, 446, under, 24, {f: is(K, A, W, K)}));
}}, {shot: true});
