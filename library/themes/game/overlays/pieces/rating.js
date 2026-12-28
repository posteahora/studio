// A rating with its stars filling. Over the head.
// Props: value ("4.9"), of (5), label.
import {shared} from '../../parts.js';

export const meta = {duration: 3, live: true, over: true, tall: true};
export const defaults = {value: '4.9', of: 5, label: '312 reviews'};

export const mount = shared(defaults, {draw(k, {value, of, label}, t) {
  const {plate, T, M, ink, fs, ss, enter, range, star, gold, clip, look, Y, N3, clamp, soft, part, wide, small, Q} = k, n = 5, v = clamp(Number(String(value).replace(',', '.')) / (Number(of) || 5)) * n * soft(part(t, .3, .9)), z = fs(40), tw = Math.min(110, wide(value, z)), row = label ? 1 : 0, flat = look === 'mobile' || look === 'world', w = tw + 36 + 28 * n + 18, x0 = 180 - w / 2, sx = x0 + 18 + tw + 26;
  const one = (x, y, on) => flat ? gold(x, y, 10.5, on ? Y : Q, 2) : star(x, y, 2.3, on);
  return enter(t, 0, plate(x0, 92, w, 70) + T(x0 + 18, 127 + z * .36, value, z, ink.ink, {fit: 112}) + range(n).map(i => { const x = sx + i * 27, y = row ? 116 : 127; return one(x, y, false) + clip(x - 14, y - 16, 28 * clamp(v - i), 32, one(x, y, true)); }).join('') + M(sx - 12, 152, label, ss(16), ink.dim, {fit: 146}), {y: 127, far: -1});
}}, {over: true});
