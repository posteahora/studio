// How people answered: two answers and their shares, true to the figures. Under the face.
// Props: question, items [{label, value}] (two, percents that make 100). times: when the result is said.
import {shared} from '../../parts.js';

export const meta = {duration: 3.8, live: true, over: true, tall: true, says: true};
export const defaults = {question: 'Do you watch with sound?', items: [{label: 'No', value: 72}, {label: 'Yes', value: 28}]};
const AT = [1];

export const mount = shared(defaults, {beats: AT, draw(k, {question, items}, t) {
  const {plate, R, M, T, ink, fs, ss, enter, soft, part, count, pad, is, mid, Y, S, on, clip, look, clamp, small} = k, h = 108, y = 488 - h, x = 24 + pad, w = 312 - 2 * pad, q = soft(part(t, AT[0], .7)), most = Math.max(...items.map(e => Number(e.value) || 0)), r = look === 'mobile' ? 10 : 0;
  return enter(t, 0, plate(24, y, 312, h) + M(x, y + 19 + mid(ss(20)), question, ss(20), ink.ink, {fit: w}) + items.map((e, i) => { const yy = y + 36 + i * 33, v = clamp((Number(e.value) || 0) / 100), own = (Number(e.value) || 0) === most, c = own ? Y : S, text = (colour) => M(x + 12, yy + 14 + mid(ss(20)), e.label, ss(20), colour, {fit: w - 90}) + (q > 0 ? T(x + w - 10, yy + 14 + mid(fs(21)), `${count(e.value, q)}%`, fs(21), colour, {a: 'end', of: `${e.value}%`, fit: 74}) : ''); return R(x, yy, w, 28, ink.ink, r, .14) + text(ink.ink) + clip(x, yy, w * v * q, 28, R(x, yy, w, 28, c, r) + text(on(c))); }).join(''), {y: y + h / 2});
}}, {over: true, exact: ['items']});
