// Several marks of one thing, as the skills of a hero: a gauge for each. A full screen.
// Props: title, items [{label, value}] (two to five), of (the full mark: 100, 10 or 5). times: when each is said.
import {shared} from '../../parts.js';

export const meta = {duration: 4.2, live: true, opens: true, says: true};
export const defaults = {title: 'What sells a reel', items: [{label: 'First line', value: 9}, {label: 'Light', value: 6}, {label: 'Sound', value: 8}, {label: 'Effects', value: 3}], of: 10};
const AT = [.4, .9, 1.4, 1.9, 2.3];

export const mount = shared(defaults, {beats: AT, draw(k, {title, items, of}, t) {
  const {scene, over, heading, plate, gauge, T, M, ink, fs, ss, low, slide, Y, S, H, pad, part, soft, count, clamp, enter, pop, prize, is, N3} = k, list = items.slice(0, 5), n = list.length, full = Number(of) > 0 ? Number(of) : 10, y0 = low(title) + 46, H0 = Math.min(488 - y0, n * 78 + 24), h = (H0 - 20) / n, most = Math.max(...list.map(e => Number(e.value) || 0)), top = list.findIndex(e => (Number(e.value) || 0) === most);
  return scene(t, {calm: true}) + heading(t, title) + enter(t, .1, plate(28, y0, 304, H0), {y: y0 + H0 / 2}) + list.map((e, i) => { const y = y0 + 10 + h * i, v = clamp((Number(e.value) || 0) / full), q = soft(part(t, AT[i] + .1, .7)), low3 = v < .4, line = y + h * .5 - 4; return slide(t, AT[i], -30, 0, M(28 + pad, line, e.label, ss(23), ink.ink, {fit: 190}) + T(332 - pad, line, count(e.value, q), fs(27), i === top ? ink.hot : ink.ink, {a: 'end', of: e.value, fit: 72}) + gauge(28 + pad, y + h * .5 + 8, 304 - 2 * pad, v * q, {h: Math.min(16, h * .24), n: 20, colour: i === top ? Y : low3 ? H : S})); }).join('') + pop(t, AT[n - 1] + .8, 322, y0 - 16, prize(322, y0 - 16, 1.2, t)) + over();
}});
