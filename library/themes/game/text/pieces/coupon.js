// An offer as a ticket: how much, for what, the word to say and until when. A full screen.
// Props: value ("-20%", "2x1", "$15"), label, code (may be left out), note (until when; may be left out). times: when the offer is said, when the code is said.
import {shared} from '../../parts.js';

export const meta = {duration: 4, live: true, says: true};
export const defaults = {value: '-20%', label: 'on your first order', code: 'HOLA20', note: 'until Sunday'};
const AT = [.5, 1.7];

export const mount = shared(defaults, {beats: AT, draw(k, {value, label, code, note: small}, t) {
  const {scene, over, block, plate, T, M, R, O, F, N, W, Y, on, ink, fs, ss, lines, enter, pop, part, soft, range, is, look, mid, confetti, prize, shake, g, blink, D, note, pixels, X} = k, y0 = 112, a = 196, b = code ? 118 : 0, c = on(Y), q = part(t, AT[1], .3), x0 = 28;
  const holes = range(9).map(i => pixels ? R(x0 + 20 + i * 32, y0 + a - 1, 14, 5, N, 0, .5) : O(x0 + 24 + i * 32, y0 + a + 4, 4, N, {o: .55})).join('');
  return scene(t) + enter(t, .05, g({x: shake(t, AT[0] + .25, 5)}, (code ? plate(x0, y0 + a + 4, 304, b) : '') + plate(x0, y0, 304, a, Y) + (code ? holes : '') + g({at: [180, y0 + 92], s: 1 + .25 * (1 - soft(part(t, AT[0], .3)))}, T(180, y0 + 84 + fs(78) * is(.42, .24, .42, .3, .32), value, fs(78), c, {a: 'middle', fit: 256, o: part(t, AT[0], .08)})) + lines(M, 180, y0 + a - 34, label, ss(24), c, {a: 'middle', room: 270, most: 1})
    + (code ? R(x0 + 26, y0 + a + 26, 252, 62, ink.ink, look === 'mobile' ? 14 : 0, .1) + (q > 0 ? T(180, y0 + a + 57 + mid(fs(38)), k.typed(code, t, AT[1], 14), fs(38), ink.hot, {a: 'middle', of: code, fit: 236}) : blink(t) ? R(176, y0 + a + 40, 8, 34, ink.dim) : '') : '')), {y: y0 + 140}) + (small ? k.slide(t, AT[1] + .4, 0, 24, note(180, y0 + a + b + 46, small, 23, W, {a: 'middle', fit: 300})) : '') + confetti(t, AT[0] + .1, 180, y0 + 60, 24) + pop(t, AT[0] + .4, 318, y0 + 4, prize(318, y0 + 4, 1.5, t)) + over();
}});
