// Ink lines rush at the speaker's face from every side and a row of words lands. The shot stays filmed.
// Props: words (two to four words). times: when they are said.
import {piece} from '../../kit.js';

export const meta = {duration: 2.4, live: true, opens: true, shot: true, person: true, says: true};
export const defaults = {words: 'Now listen closely'};

export const mount = piece(defaults, {beats: [.35], draw(k, {words: said}, t, {left}) {
  const {is, live, focus, K, W, Y, C, P, stay, tag, slam, thrown, big, caps, headTop, mix, g, quake, sized, dots, D} = k, q = stay(t, 0, .25, left), z = 1 + .16 * q, cy = Math.max(230, headTop + 110), s = Math.min(46, sized(caps(said), 46, 280));
  return g({at: [180, cy], s: z, ...quake(t, .5, 5)}, live()) + (q > .02 ? dots(is(D, D, C, K), 420, 240, 0, 7 * q) + focus(180, cy, 124, 176, 92, is(W, W, W, W), t, .024, q) + focus(180, cy, 134, 190, 80, K, t + 4, .02, q) : '') + (left > .4 ? slam(t, .35, 180, 446, tag(180, 412, said, s, {face: big, f: is(Y, Y, Y, P), h: s * 1.6, turn: is(-5, -2, -2, -6)})) : '');
}}, {shot: true});
