// Two choices side by side, and the one the speaker takes. Under the face.
// Props: names (two, one or two words), pick (1 or 2). times: when each is said, then the choice.
import {shared} from '../../parts.js';

export const meta = {duration: 3.6, live: true, over: true, tall: true, says: true};
export const defaults = {names: ['Photo', 'Reel'], pick: 2};

export const mount = shared(defaults, {beats: [.1, .6, 1.8], draw(k, {names, pick}, t) {
  const {plate, T, fs, ink, slide, pop, badge, part, g, H, S, Y, N, W, on, X, wrap, lines, prize, shake, ease, is} = k, win = Number(pick) === 1 ? 0 : 1, q = ease(t, 1.8, .3), z = fs(28);
  const card = i => { const x = i ? 194 : 24, own = q > 0 && i === win; return g({at: [x + 71, 440], s: own ? 1 + .06 * q : 1 - .1 * q * (i === win ? 0 : 1), o: i === win ? 1 : 1 - .5 * q}, plate(x, 404, 142, 78, own ? Y : undefined) + T(x + 71 + is(0, 0, 0, 0, 3), 443 + z * .36, names[i], z, own ? on(Y) : ink.ink, {a: 'middle', fit: 116})); };
  return slide(t, .1, -200, 0, card(0)) + slide(t, .6, 200, 0, card(1)) + g({x: shake(t, 1, 4), o: 1 - q}, pop(t, .95, 180, 443, badge(180, 443, 19, '', H) + T(181, 443 + fs(19) * .4, 'VS', fs(19), k.look === 'mobile' ? W : on(H), {a: 'middle'}))) + pop(t, 1.95, win ? 318 : 42, 402, prize(win ? 318 : 42, 402, 1.1, t));
}}, {over: true, exact: ['names']});
