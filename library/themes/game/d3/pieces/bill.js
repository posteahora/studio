// What a thing is made of in money: lines that add up to the whole. A full screen. The whole is worked out from the lines.
// Props: title, items [{label, value}] (two to five), unit ("$" before, "€" after), total (the word for the whole). times: when each line is said, then the whole.
import {shared} from '../../parts.js';

export const meta = {duration: 4.6, live: true, opens: true, says: true};
export const defaults = {title: 'What a reel costs me', items: [{label: 'Light', value: 0}, {label: 'Phone stand', value: 18}, {label: 'Microphone', value: 24}], unit: '$', total: 'All in all'};
const AT = [.4, 1, 1.6, 2.1, 2.6];

export const mount = shared(defaults, {beats: [...AT, 3], draw(k, {title, items, unit, total}, t) {
  const {scene, over, heading, plate, T, M, ink, fs, ss, low, slide, pad, R, Y, on, part, soft, count, is, enter, prize, range, g} = k, list = items.slice(0, 5), n = list.length, sum = list.reduce((a, e) => a + (Number(e.value) || 0), 0), money = v => { const s = Math.round(v * 100) / 100; return /^[$£¥]/.test(unit ?? '') ? `${unit}${s}` : `${s} ${unit ?? ''}`.trim(); }, y0 = low(title) + 32, h = Math.min(54, (398 - y0) / n), end = AT[n - 1] + .6, places = Number.isInteger(sum) ? 1 : 100, rising = q => Math.round(sum * q * places) / places;
  return scene(t, {calm: true}) + heading(t, title) + enter(t, .1, plate(28, y0, 304, h * n + 18), {y: y0 + 80}) + list.map((e, i) => { const y = y0 + 9 + h * (i + .5); return slide(t, AT[i], -30, 0, M(28 + pad, y + ss(23) * is(.5, .3, .5, .36, .36), e.label, ss(23), ink.ink, {fit: 170}) + T(332 - pad, y + fs(25) * is(.5, .3, .5, .36, .35), money(Number(e.value) || 0), fs(25), ink.hot, {a: 'end', fit: 92})) + (i ? R(28 + pad, y - h / 2, 304 - 2 * pad, 2, ink.dim, 0, .4) : ''); }).join('') + enter(t, end, plate(28, y0 + h * n + 40, 304, 66, Y) + M(28 + pad, y0 + h * n + 73 + ss(23) * is(.5, .3, .5, .36, .36), total, ss(23), on(Y), {fit: 130}) + T(332 - pad, y0 + h * n + 73 + fs(40) * is(.5, .3, .5, .36, .35), money(rising(soft(part(t, end + .1, .6)))), fs(40), on(Y), {a: 'end', of: money(sum), fit: 150}), {y: y0 + h * n + 73}) + over();
}});
