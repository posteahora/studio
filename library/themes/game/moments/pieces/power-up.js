// The speaker lights up with an edge of light and grows a little: the moment the advice starts to work. The face stays as it is.
// Props: word (one or two words), note (may be left out). times: when it happens.
import {shared} from '../../parts.js';

export const meta = {duration: 3.6, live: true, opens: true, person: true, says: true};
export const defaults = {word: 'Level up', note: 'say the price first'};

export const mount = shared(defaults, {beats: [.6], draw(k, {word, note: small}, t, {left}) {
  const {live, person, contour, R, N, Y, W, S, part, stay, blink, enter, said, note, fs, over, range, hash, flash, g, prize, soft, look} = k, q = stay(t, .6, .35, left), s = 1 + .07 * q, c = blink(t, 6) && t < 1.5 ? W : Y;
  return g({at: [180, 640], s}, live()) + R(0, 0, 360, 640, N, 0, .42 * q) + range(10).map(i => { const u = (t * .7 + hash(i)) % 1; return t < .6 ? '' : g({x: 24 + 312 * hash(i + 9), y: 600 - 520 * u, o: q * (1 - u)}, k.pixels ? R(-4, -4, 8, 22, c) : R(-3, 0, 6, 26, c, 3)); }).join('') + (q > .02 ? contour(c, 7 * q, 0, 0, s) : '') + person(0, 0, s) + flash(t, .6, .5) + k.bye(left, enter(t, .85, said(180, 398, word, fs(34), {f: Y}), {y: 436}) + (small ? k.slide(t, 1.2, 0, 20, said(180, 460 + (look === 'mobile' ? 8 : 0), small, k.ss(21), {h: 34, face: k.small})) : '')) + over();
}}, {shot: true, stands: 3.6});
