// Who does what and when: tasks as bars over weeks or days, with a line that walks through them. A full screen.
// Props: title, items [{label, from, to}] (two to five; numbers of the columns, from 1), columns (their names, three to seven). times: when each task is said.
import {shared} from '../../parts.js';

export const meta = {duration: 4.4, live: true, opens: true, says: true};
export const defaults = {title: 'A launch in four weeks', items: [{label: 'Script', from: 1, to: 1}, {label: 'Filming', from: 2, to: 3}, {label: 'Editing', from: 3, to: 4}, {label: 'Ads', from: 4, to: 4}], columns: ['1', '2', '3', '4']};
const AT = [.5, 1.1, 1.7, 2.2, 2.7];

export const mount = shared(defaults, {beats: AT, draw(k, {title, items, columns}, t) {
  const {scene, over, heading, plate, R, N, N2, N3, W, S, Y, H, G, T, M, note, fs, ss, low, look, clip, part, ease, clamp, is, block, button, F, prize, along, ink, on, slide, pixels} = k, list = items.slice(0, 5), n = list.length, cols = columns.slice(0, 7), m = Math.max(1, cols.length), y0 = low(title) + 64, h = Math.min(62, (486 - y0) / n), step = 304 / m, inks = [S, G, H, Y, S], walk = ease(t, .5, AT[n - 1] + .4), tall = h * n + 12, night = look === 'mobile' ? k.S3 : N2;
  const bar = (x, y, w, hh, c) => is(() => block(x + 4, y, w - 8, hh, c), () => block(x + 4, y, w - 8, hh, c), () => R(x + 2, y, w - 4, hh, c), () => button(x + 5, y, w - 10, hh - 6, c, {r: 11}), () => R(x + 2, y, w - 4, hh, c) + R(x + 2, y, 6, hh, k.lit(c)))();
  return scene(t, {calm: true}) + heading(t, title) + cols.map((c, i) => note(28 + step * (i + .5), y0 - 16, c, 20, look === 'arcade' ? k.Q : W, {a: 'middle', fit: step - 6})).join('') + plate(28, y0 - 4, 304, tall, night) + k.range(m - 1).map(i => R(28 + step * (i + 1) - 1, y0 + 6, 2, tall - 20, look === 'mobile' ? N : W, 0, .16)).join('')
    + list.map((e, i) => { const a = clamp((Number(e.from) || 1) - 1, 0, m - 1), b = clamp(Number(e.to) || a + 1, a + 1, m), q = ease(t, AT[i], .4), x = 28 + step * a, w = step * (b - a), y = y0 + 6 + h * i, hh = h - 14, c = inks[i], z = Math.min(ss(21), hh * .62), inner = w - 24, long = k.wide(e.label, z, k.small) > inner, left = x + w + 146 < 336 || x < 150; return q <= 0 ? '' : clip(x - 6, y - 8, (w + 12) * q, hh + 18, bar(x, y, w, hh, c)) + (long ? slide(t, AT[i] + .2, left ? 20 : -20, 0, note(left ? x + w + 8 : x - 8, y + hh / 2 + z * is(.5, .3, .5, .36, .36), e.label, 19, W, {a: left ? 'start' : 'end', fit: left ? 324 - x - w : x - 40})) : M(x + w / 2, y + (look === 'mobile' ? hh - 6 : hh) / 2 + z * is(.5, .3, .5, .36, .36), e.label, z, on(c), {a: 'middle', fit: inner, o: part(t, AT[i] + .2, .2)})); }).join('')
    + (walk > 0 ? R(28 + 304 * walk - 2, y0 - 4, 4, tall, Y, 0, .9) + prize(28 + 304 * walk, y0 + tall + 2, .8, t) : '') + over();
}});
