// It was so much, it is so much: columns that rise to the new figure. Under the face.
// Props: from, to (figures as text), label.
import {shared} from '../../parts.js';

export const meta = {duration: 3.4, live: true, over: true, tall: true, says: true};
export const defaults = {from: '4', to: '26', label: 'orders a week'};

export const mount = shared(defaults, {draw(k, {from, to, label}, t) {
  const {plate, T, M, ink, fs, ss, enter, pad, range, soft, part, Y, S, R, count, prize, pop, is, F, wide, H, look} = k, n = 5, a = Number(String(from).replace(/[^\d.]/g, '')) || 0, b = Number(String(to).replace(/[^\d.]/g, '')) || 1, most = Math.max(a, b, .001), x = 24 + pad, z = fs(40);
  return enter(t, 0, plate(24, 392, 312, 96) + range(n).map(i => { const v = (a + (b - a) * (i / (n - 1))) / most, h = Math.max(6, 62 * v), q = soft(part(t, .25 + i * .13, .35)), c = i === n - 1 ? Y : S; return k.pixels ? range(Math.ceil(h / 9)).map(j => (j + .5) * 9 <= h * q + 4 ? R(x + i * 25, 472 - (j + 1) * 9, 19, 7, c) : '').join('') : R(x + i * 25, 474 - h * q, 18, h * q, c, is(0, 0, 0, 6, 0)); }).join('') + T(336 - pad, 436, count(to, soft(part(t, .5, .8))), z, ink.hot, {a: 'end', of: to, fit: 130}) + M(336 - pad, 466, label, ss(18), ink.ink, {a: 'end', fit: 140}), {y: 440}) + pop(t, .95, x + 4 * 25 + 9, 390, prize(x + 109, 390, .8, t));
}}, {over: true});
