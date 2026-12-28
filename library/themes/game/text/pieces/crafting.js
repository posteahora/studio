// What it is made of: two or three things put together give the result, each with its picture. A full screen.
// Props: title, items (two or three short names), result, images (the things in their order, then the result). times: when each thing is said, then the result.
import {shared} from '../../parts.js';

export const meta = {duration: 4.6, live: true, says: true};
export const defaults = {title: 'Three things and a dessert', items: ['Berries', 'Cream', 'Biscuit'], result: 'Ready in 10 minutes', images: []};
const AT = [.4, .9, 1.4, 2.1];

export const mount = shared(defaults, {beats: AT, draw(k, {title, items, result}, t) {
  const {scene, over, heading, shown, X, T, note, low, enter, pop, g, land, part, fs, W, Y, is, range, said, confetti, prize, F, N, plate, soft} = k, list = items.slice(0, 3), n = Math.max(1, list.length), y0 = low(title) + 28, w = n > 2 ? 88 : 118, gap = (304 - n * w) / Math.max(1, n - 1 || 1), h = 74, x = i => 28 + i * (w + (n > 1 ? gap : 0)), top = y0 + h + 60, H = Math.min(200, 462 - top), at = AT[Math.min(3, n)], last = part(t, at, .35);
  return scene(t, {calm: true}) + heading(t, title) + list.map((s, i) => pop(t, AT[i], x(i) + w / 2, y0 + h / 2, shown(i, x(i), y0, w, h, 1.1)) + pop(t, AT[i] + .1, x(i) + w / 2, y0 + h + 24, note(x(i) + w / 2, y0 + h + 30, s, 19, W, {a: 'middle', fit: w + gap - 6})) + (i ? pop(t, AT[i], x(i) - gap / 2, y0 + h / 2, X(x(i) - gap / 2, y0 + h / 2 + fs(30) * is(.5, .28, .5, .32, .33), '+', fs(30), Y, {a: 'middle', e: 4})) : '')).join('')
    + g({y: 5 * Math.sin(t * 6)}, pop(t, at - .3, 180, top - 16, F([[162, top - 24], [198, top - 24], [180, top - 6]], Y, {stroke: N, sw: 7, under: true}))) + (last > 0 ? g({at: [180, top + H / 2], s: Math.max(.01, land(last))}, shown(n, 64, top, 232, H, 1.25 - .2 * soft(part(t, at, 1.8)))) + enter(t, at + .25, said(180, top + H - 18, result, fs(25), {f: Y, room: 290}), {y: top + H}) : '') + confetti(t, at + .1, 180, top + 40, 26) + pop(t, at + .4, 298, top, prize(298, top, 1.5, t)) + over();
}});
