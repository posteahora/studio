// A word that gives a discount: how much and the word itself. Under the face.
// Props: value ("-20%"), code, note (until when; may be left out). times: when the code is said.
import {shared} from '../../parts.js';

export const meta = {duration: 3.6, live: true, over: true, tall: true, says: true};
export const defaults = {value: '-20%', code: 'HOLA20', note: 'until Sunday'};
const AT = [.7];

export const mount = shared(defaults, {beats: AT, draw(k, {value, code, note: small}, t) {
  const {plate, T, M, R, O, N, Y, on, ink, fs, ss, enter, typed, mid, is, range, pixels, g, part, pad, look} = k, h = 84, y = 488 - h, w = 118, x = 24;
  return enter(t, 0, plate(x + w - 6, y, 318 - w, h) + plate(x, y, w, h, Y) + range(5).map(i => pixels ? R(x + w - 3, y + 7 + i * 16, 5, 8, N, 0, .55) : O(x + w - 1, y + 11 + i * 15.5, 3, N, {o: .55})).join('') + g({at: [x + w / 2, y + h / 2], s: 1 + .16 * Math.sin(Math.PI * part(t, .4, .3))}, T(x + w / 2 + is(0, 0, 0, 0, 3), y + h / 2 + mid(fs(35)), value, fs(35), on(Y), {a: 'middle', fit: w - 22})) + T(x + w + 14, y + (small ? 32 : h / 2) + mid(fs(31)), typed(code, t, AT[0], 13), fs(31), ink.hot, {of: code, fit: 304 - w - pad}) + (small ? M(x + w + 14, y + h - is(14, 18, 14, 16, 15), small, ss(18), ink.dim, {fit: 304 - w - pad}) : ''), {y: y + h / 2});
}}, {over: true});
