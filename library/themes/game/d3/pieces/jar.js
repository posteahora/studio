// One share of a whole as a jar that fills to it: places taken, a goal, stock. A full screen.
// Props: value (a percent, 0 to 100), label (a short line), note (may be left out). times: when the figure is said.
import {shared} from '../../parts.js';

export const meta = {duration: 3.8, live: true, opens: true, says: true};
export const defaults = {value: 82, label: 'of the places are taken', note: 'the rest close on Friday'};

export const mount = shared(defaults, {beats: [.4], draw(k, {value, label, note: small}, t) {
  const {scene, over, range, F, R, D, N, N2, S, Y, Y2, Y3, W, X, note, fs, glide, part, count, clamp, look, lines, is, clip, blend, prize, pop, pixels, hash, O} = k, v = clamp(Number(value) / 100 || 0), q = glide(part(t, .4, 1.4)), [x, y, w, h] = [98, 168, 164, 188], e = 8, round = look === 'mobile' ? 26 : 0, level = y + h * (1 - v * q), wave = pixels ? 8 : 5;
  const glass = blend(N2, S, .35), surface = v * q <= 0 || v >= 1 && q >= 1 ? '' : range(Math.ceil(w / wave)).map(i => { const up = Math.sin(i * wave / 22 + t * 4) * 3 * (1 - part(t, 1.8, 1.6) * .6); return R(x + i * wave, level + up, wave + .4, 8, Y3); }).join('');
  const bubbles = range(9).map(i => { const z = (t * (.25 + .2 * hash(i)) + hash(i + 5)) % 1, by = y + h - z * h; return by < level + 12 ? '' : pixels ? R(x + 14 + hash(i + 2) * (w - 34), by, 6, 6, Y3, 0, .8) : O(x + 14 + hash(i + 2) * (w - 28), by, 3.5, Y3, {o: .8}); }).join('');
  return scene(t, {calm: true}) + R(x + 22 - e, y - 34, w - 44 + 2 * e, 40, N, round / 2) + R(x + 22, y - 26, w - 44, 26, glass) + R(x + 12 - e, y - 48, w - 24 + 2 * e, 24, N, round / 3) + R(x + 12, y - 42, w - 24, 12, is(k.B3, k.B3, S, k.H, k.Y), round / 4)
    + R(x - e, y - e, w + 2 * e, h + 2 * e, N, round && round + e) + R(x, y, w, h, glass, round) + clip(x, y, w, h, R(x, level + 4, w, h, Y) + R(x, level + 4, 14, h, Y3, 0, .7) + R(x + w - 14, level + 4, 14, h, Y2, 0, .8) + bubbles + surface, round) + [.25, .5, .75].map(m => R(x + w - 26, y + h * (1 - m) - 2, 26, 4, N, 0, .8)).join('') + R(x + 16, y + 14, 10, h - 28, W, 5, .28)
    + X(180, y + h / 2 + fs(62) * is(.5, .28, .5, .34, .35), `${count(value, q)}%`, fs(62), W, {a: 'middle', of: `${value}%`, fit: 144, e: 6}) + (v >= 1 ? pop(t, 1.9, x + w, y - 30, prize(x + w, y - 30, 1.3, t)) : '')
    + k.slide(t, 1, 0, 30, lines(X, 180, is(414, 404, 414, 414, 414), label, is(26, 46, 26, 36, 44), look === 'arcade' ? Y : W, {a: 'middle', room: 304, most: 2, e: 5})) + (small ? k.slide(t, 1.4, 0, 20, note(180, 490, small, 20, look === 'arcade' ? S : W, {a: 'middle', fit: 304})) : '') + over();
}});
