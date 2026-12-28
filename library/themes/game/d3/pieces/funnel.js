// How many get to the end: each stage is as wide as the people left in it. A full screen.
// Props: title, items [{label, value}] (three or four, falling figures). times: when each stage is said.
import {shared} from '../../parts.js';

export const meta = {duration: 4.4, live: true, opens: true, says: true};
export const defaults = {title: 'From view to client', items: [{label: 'saw it', value: 1000}, {label: 'wrote', value: 180}, {label: 'bought', value: 42}]};
const AT = [.4, 1.2, 2, 2.7];

export const mount = shared(defaults, {beats: AT, draw(k, {title, items}, t) {
  const {scene, over, heading, plate, block, R, F, N, W, S, S3, Y, H, X, note, fs, soft, part, count, low, g, glide, look, on, prize, range, drop, button, is, T, mix, D} = k, list = items.slice(0, 4), n = list.length, most = Math.max(...list.map(e => Number(e.value) || 0), .001), y0 = low(title) + 40, step = (496 - y0) / n, h = Math.min(62, step - 52), inks = [S, k.G, H, Y];
  return scene(t, {calm: true}) + heading(t, title) + list.map((e, i) => { const v = (Number(e.value) || 0) / most, w = Math.max(26, 296 * v), last = i === n - 1, c = last ? Y : inks[i], y = y0 + i * step, q = soft(part(t, AT[i], .6)), prev = i ? Math.max(26, 296 * (Number(list[i - 1].value) || 0) / most) : 296, now = mix(prev, w, q); if (q <= 0) return ''; return (i ? range(4).map(j => { const u = part((t * 1.2 + j * .25) % 1, 0, 1); return t > AT[i] + .3 ? R(180 - 4 + (k.hash(j + i * 7) - .5) * w * .6, y - 24 + 22 * u, 7, 7, c, look === 'mobile' ? 4 : 0, .9 * (1 - u)) : ''; }).join('') : '')
      + is(() => block(180 - now / 2, y, now, h, c), () => block(180 - now / 2, y, now, h, c), () => R(180 - now / 2, y, now, h, c) + range(Math.floor(now / 12)).map(j => R(180 - now / 2 + j * 12 + 10, y, 2, h, N, 0, .5)).join(''), () => button(180 - now / 2, y, now, h - 6, c, {r: Math.min(18, now / 2)}), () => R(180 - now / 2, y, now, h, c))()
      + (w > 150 ? T(180, y + h / 2 + fs(29) * is(.5, .28, .5, .32, .35), `${count(e.value, q)}`, fs(29), look === 'mobile' ? W : on(c), {a: 'middle', fit: w - 16, ...(look === 'mobile' ? {stroke: N, sw: 4} : {})}) : X(180 + w / 2 + 14, y + h / 2 + fs(29) * is(.5, .28, .5, .32, .35), `${count(e.value, q)}`, fs(29), c, {fit: 100}))
      + note(w > 150 ? 180 : 180 - w / 2 - 14, w > 150 ? y + h + 24 : y + h / 2 + 7, e.label, 20, W, {a: w > 150 ? 'middle' : 'end', fit: w > 150 ? 280 : 130}); }).join('') + over();
}});
