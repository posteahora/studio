// Two to four things to choose from, with their pictures and prices, and the one to take. A full screen.
// Props: title, items [{label, value}] (value: the price or a word; may be empty), best (the number of the one to take, from 1; 0 for none), images (one for each). times: when each is said, then the best.
import {shared} from '../../parts.js';

export const meta = {duration: 4.6, live: true, says: true};
export const defaults = {title: 'Pick your box', items: [{label: 'Citrus', value: '$12'}, {label: 'Coffee', value: '$14'}, {label: 'Berries', value: '$15'}, {label: 'Mint', value: '$12'}], best: 3, images: []};
const AT = [.4, .8, 1.2, 1.6];

export const mount = shared(defaults, {beats: AT, draw(k, {title, items, best}, t) {
  const {scene, over, heading, plate, photo, clip, M, T, ink, ss, fs, low, enter, g, land, part, soft, Y, on, prize, pop, is, confetti, wide, small} = k, list = items.slice(0, 4), n = list.length, cols = n === 3 || n < 3 && n > 1 ? n === 3 ? 1 : 2 : 2, y0 = low(title) + 30, rows = Math.ceil(n / cols), gap = 16, w = (304 - gap * (cols - 1)) / cols, h = Math.min(220, (494 - y0 - gap * (rows - 1)) / rows), e = is(7, 12, 6, 8, 8), end = AT[n - 1] + .6, own = Number(best) - 1;
  return scene(t, {calm: true}) + heading(t, title) + list.map((a, i) => { const x = 28 + (i % cols) * (w + gap), y = y0 + Math.floor(i / cols) * (h + gap), hit = i === own ? part(t, end, .3) : 0, c = hit > 0 ? on(Y) : ink.ink, flat = cols === 1, pw = flat ? h * 1.25 : w - 2 * e, ph = flat ? h - 2 * e : h - 2 * e - 32, tx = flat ? x + e + pw + 16 : x + e + 4, z = ss(20), price = a.value ? wide(a.value, fs(22)) + 8 : 0;
    return enter(t, AT[i], g({at: [x + w / 2, y + h / 2], s: 1 + .04 * land(hit)}, plate(x, y, w, h, hit > 0 ? Y : undefined) + clip(x + e, y + e, pw, ph, photo(i, x + e, y + e, pw, ph, 1.25 - .15 * soft(part(t, AT[i], 1.8))), is(0, 0, 0, 12, 0)) + (flat ? M(tx, y + h / 2 - 4, a.label, ss(24), c, {fit: x + w - 14 - tx}) + T(tx, y + h / 2 + 28, a.value, fs(27), hit > 0 ? c : ink.hot, {fit: x + w - 14 - tx}) : M(tx, y + h - is(12, 17, 12, 13, 13), a.label, z, c, {fit: w - 2 * e - 10 - price}) + T(x + w - e - 4, y + h - is(12, 17, 12, 13, 13), a.value, fs(22), hit > 0 ? c : ink.hot, {a: 'end', fit: w * .5}))), {x: x + w / 2, y: y + h / 2, far: .7}) + (hit > 0 ? pop(t, end, x + w - 6, y + 2, prize(x + w - 6, y + 2, 1.4, t)) + confetti(t, end, x + w / 2, y + h / 2, 20) : ''); }).join('') + over();
}});
