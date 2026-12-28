// Which day of a challenge or a course it is. Over the head.
// Props: label ("Day"), value, of (may be 0: no end), note (may be left out).
import {shared} from '../../parts.js';

export const meta = {duration: 3.2, live: true, over: true, tall: true, says: true};
export const defaults = {label: 'Day', value: 7, of: 30, note: 'without sugar'};

export const mount = shared(defaults, {draw(k, {label, value, of, note: small}, t) {
  const {plate, T, M, ink, fs, ss, gauge, enter, soft, part, count, pad, wide, is, mid, note, W, prize, pop} = k, whole = Number(of) || 0, z = fs(34), s = `${label} ${value}`, w = Math.min(312, Math.max(190, wide(s, z) + (whole ? wide(`/${whole}`, fs(22), k.small) + 14 : 0) + 2 * pad + 6)), x = 180 - w / 2, h = whole ? 84 : 60, y = 88;
  return enter(t, 0, plate(x, y, w, h) + T(x + pad, y + 30 + mid(z), `${label} ${count(value, soft(part(t, .3, .5)))}`, z, ink.hot, {of: s, fit: w - 2 * pad - (whole ? 60 : 0)}) + (whole ? M(x + w - pad, y + 30 + mid(z), `/${whole}`, ss(22), ink.dim, {a: 'end', fit: 60}) + gauge(x + pad, y + h - 28, w - 2 * pad, soft(part(t, .4, .7)) * Math.min(1, (Number(value) || 0) / whole), {h: 12, n: 15}) : ''), {y: y + h / 2, far: -1}) + (small ? enter(t, .5, note(180, y + h + 30, small, 20, W, {a: 'middle', fit: 304}), {y: y + h + 24, far: -.4}) : '') + pop(t, 1.1, x + w - 2, y, prize(x + w - 2, y, 1.1, t));
}}, {over: true});
