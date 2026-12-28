// How long an offer still stands: the figure falls to its number. Over the head.
// Props: value (a number), unit, label.
import {shared} from '../../parts.js';

export const meta = {duration: 3.2, live: true, over: true, tall: true, says: true};
export const defaults = {value: 3, unit: 'days', label: 'until the price goes up'};

export const mount = shared(defaults, {draw(k, {value, unit, label}, t) {
  const {plate, T, M, X, ink, fs, ss, enter, clip, range, H, Y, on, wide, small, part, pop, is, note, W, pad, shake, g} = k, n = Math.max(0, Math.round(Number(value) || 0)), steps = 3, u = Math.min(steps, Math.max(0, (t - .35) / .32)), i = Math.floor(u), q = k.glide(Math.min(1, (u - i) * 1.6)), z = fs(50), now = n + steps - i, uz = ss(26), uw = wide(unit, uz, small), dw = Math.max(64, wide(n + steps, z) + 24), w = dw + uw + 34 + pad, x = 180 - w / 2, y = 88, foot = y + 35 + z * is(.5, .3, .5, .36, .35);
  return g({x: shake(t, 1.35, 4)}, enter(t, 0, plate(x, y, w, 70) + clip(x + 6, y + 5, dw, 60, T(x + 6 + dw / 2, foot - 64 * q, now, z, ink.hot, {a: 'middle'}) + (i < steps ? T(x + 6 + dw / 2, foot + 64 - 64 * q, now - 1, z, ink.hot, {a: 'middle'}) : '')) + M(x + dw + 14, y + 35 + uz * .36, unit, uz, ink.ink, {fit: 200}), {y: y + 35, far: -1})) + enter(t, .4, note(180, 184, label, 19, W, {a: 'middle', fit: 304}), {y: 180, far: .4});
}}, {over: true});
