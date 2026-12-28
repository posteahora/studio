// What a price or a sum is made of: layers of one tower, each as tall as its part. A full screen.
// Props: title, items [{label, value}] (two to five, from the bottom up), unit ("$" stands before the figure, other units after it). times: when each layer is said.
import {shared} from '../../parts.js';

export const meta = {duration: 4.4, live: true, opens: true, says: true};
export const defaults = {title: 'What is inside $70', items: [{label: 'Work', value: 35}, {label: 'Materials', value: 21}, {label: 'Delivery', value: 14}], unit: '$'};
const AT = [.4, 1, 1.6, 2.2, 2.7];

export const mount = shared(defaults, {beats: AT, draw(k, {title, items, unit}, t) {
  const {scene, over, heading, drop, block, R, F, D, N, W, S, Y, H, G, L, X, T, note, fs, low, look, part, count, soft, slide, lit, shaded, is} = k, list = items.slice(0, 5), n = list.length, sum = list.reduce((a, e) => a + Math.max(0, Number(e.value) || 0), 0) || 1, y0 = low(title) + 44, foot = 484, H0 = foot - y0, inks = [S, G, H, Y, L], money = v => /^[$£¥]/.test(unit) ? `${unit}${v}` : `${v}${unit === '%' ? '%' : unit ? ` ${unit}` : ''}`, x = 32, w = 116; let y = foot;
  const rows = list.map((e, i) => { const h = H0 * Math.max(0, Number(e.value) || 0) / sum; y -= h; return {e, i, y, h, mid: y + h / 2}; }), gap = Math.min(56, H0 / n);
  // the names keep a distance even when their layers are thin
  const place = rows.map(r => r.mid); for (let i = 0; i < n; i++) place[i] = Math.min(place[i], i ? place[i - 1] - gap : foot - 16); for (let i = n - 1; i >= 0; i--) place[i] = Math.max(place[i], i < n - 1 ? place[i + 1] + gap : y0 + 14);
  const layer = ({y, h, i}) => { const c = inks[i]; return is(() => block(x, y + 4, w, Math.max(2, h - 6), c), () => block(x, y + 4, w, Math.max(2, h - 6), c), () => R(x, y + 2, w, Math.max(2, h - 4), c) + k.range(Math.floor(h / 12)).map(j => R(x, y + 10 + j * 12, w, 2, N, 0, .35)).join(''), () => R(x - 5, y - 3, w + 10, h + 8, N, 14) + R(x, y + 2, w, Math.max(2, h - 2), shaded(c), 9) + R(x, y + 2, w, Math.max(2, h - 8), c, 9) + R(x + 8, y + 6, w - 16, Math.min(9, h * .25), lit(c), 5, .8), () => F([[x, y + 2], [x + w, y + 2], [x + w, y + h - 2], [x, y + h - 2]], c, {stroke: N, sw: 3}) + R(x, y + 2, 7, Math.max(0, h - 4), lit(c)))(); };
  return scene(t, {calm: true}) + heading(t, title) + rows.map(r => r.h > 0 ? drop(t, AT[r.i], layer(r), {far: 340}) : '').join('') + rows.map(({e, i, mid}) => { const at = place[i], q = soft(part(t, AT[i] + .25, .3)); return D([[x + w + 6, mid], [x + w + 18, at], [x + w + 30, at]], W, 3, q, {o: .8}) + slide(t, AT[i] + .3, 40, 0, X(x + w + 38, at + fs(27) * .2, money(count(e.value, soft(part(t, AT[i] + .3, .4)))), fs(27), inks[i], {fit: 140, of: money(e.value), e: 5}) + note(x + w + 38, at + fs(27) * .2 + 21, e.label, 18, W, {fit: 140})); }).join('') + over();
}});
