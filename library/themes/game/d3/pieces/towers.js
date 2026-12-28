// A comparison of two to five things as columns true to their figures. A full screen.
// Props: title, items [{label, value}], unit (written after each figure), best (the number of the one that matters, from 1). times: when each is said.
import {shared} from '../../parts.js';

export const meta = {duration: 4.2, live: true, opens: true, says: true};
export const defaults = {title: 'Where clients come from', items: [{label: 'Reels', value: 48}, {label: 'Friends', value: 31}, {label: 'Search', value: 17}], unit: '%', best: 1};
const AT = [.4, .9, 1.4, 1.9, 2.3];

export const mount = shared(defaults, {beats: AT, draw(k, {title, items, unit, best}, t) {
  const {scene, over, heading, column, note, T, X, fs, S, Y, W, part, soft, count, prize, pop, range, D, N, is, mix, low, wide, small} = k, list = items.slice(0, 5), n = list.length, most = Math.max(...list.map(e => Number(e.value) || 0), .001), foot = is(500, 470, 458, 462, 462), top = low(title) + 104, high = foot - top, w = Math.min(70, 270 / n - 14), step = 304 / n, tight = list.some(e => wide(e.label, is(13.7, 24.7, 13.7, 19, 18.6), small) > step * 1.2);      // long names stand in two rows, in turn
  return scene(t) + heading(t, title) + (k.look === 'platformer' ? k.R(0, foot + 6, 360, 4, N, 0, 0) : D([[24, foot + 4], [336, foot + 4]], N, 8)) + list.map((e, i) => { const x = 28 + step * (i + .5) - w / 2, h = Math.max(12, high * (Number(e.value) || 0) / most), q = soft(part(t, AT[i], .6)), own = i === Number(best) - 1; return column(x, foot, w, h, q, own ? Y : S) + (q > .05 ? X(x + w / 2, foot - h * q - 16, `${count(e.value, q)}${unit ? (unit === '%' ? '%' : ` ${unit}`) : ''}`, fs(27), own ? Y : W, {a: 'middle', fit: step + 8, e: 5}) : '') + note(x + w / 2, foot + is(40, 30, 32, 32, 32) + (tight && i % 2 ? 24 : 0), e.label, 19, W, {a: 'middle', fit: tight ? Math.min(step * 2 - 12, 2 * (x + w / 2 - 12), 2 * (348 - x - w / 2)) : step - 4}) + (own ? pop(t, AT[i] + .6, x + w / 2, foot - h - 62, prize(x + w / 2, foot - h - 62, 1, t)) : ''); }).join('') + over();
}});
