// What a whole is made of: fifty tiles, each two percent, taken by one part after the other. A full screen.
// Props: title, items [{label, value}] (two to four, percents that make 100). times: when each part is said.
import {shared} from '../../parts.js';

export const meta = {duration: 4.4, live: true, opens: true, says: true};
export const defaults = {title: 'Where the hour goes', items: [{label: 'Filming', value: 20}, {label: 'Editing', value: 60}, {label: 'Posting', value: 20}]};
const AT = [.4, 1.2, 2, 2.7];

export const mount = shared(defaults, {beats: AT, draw(k, {title, items}, t) {
  const {scene, over, heading, block, orb, R, F, N, N3, Q, S, Y, H, G, W, X, M, note, fs, part, range, soft, low, is, look, badge, land, g, pop, on, plate, ink, T, count} = k, list = items.slice(0, 4), inks = [Y, S, H, G], sum = list.reduce((a, e) => a + (Number(e.value) || 0), 0) || 1, cells = 50, cols = 10, u = 30.4, y0 = low(title) + 34; let from = 0; const parts = list.map((e, i) => { const n = i === list.length - 1 ? cells - from : Math.round((Number(e.value) || 0) / sum * cells), out = {e, i, from, n}; from += n; return out; });
  const tile = (x, y, c, s) => is(() => block(x + 4, y + 4, 21, 21, c, 3), () => block(x + 4, y + 4, 21, 21, c, 3), () => R(x + 2, y + 2, 25, 25, c), () => R(x + 1, y + 1, 28, 28, N, 9) + R(x + 4, y + 4, 22, 21, c, 6) + R(x + 7, y + 6, 14, 6, W, 3, .5), () => F([[x + 15, y + 1], [x + 28, y + 15], [x + 15, y + 28], [x + 2, y + 15]], c))();
  return scene(t, {calm: true}) + heading(t, title) + plate(24, y0 - 8, 312, 5 * u + 16, look === 'mobile' ? k.S3 : k.N2) + range(cells).map(j => { const p = parts.find(p => j >= p.from && j < p.from + p.n) ?? parts.at(-1), x = 28 + (j % cols) * u, y = y0 + Math.floor(j / cols) * u, q = part(t, AT[p.i] + (j - p.from) * .6 / Math.max(1, p.n), .2); return q <= 0 ? R(x + 12, y + 12, 6, 6, W, 0, .25) : g({at: [x + 15, y + 15], s: Math.max(.01, land(q))}, tile(x, y, inks[p.i])); }).join('')
    + parts.map(({e, i}) => { const y = y0 + 5 * u + 46 + i * 42; return k.slide(t, AT[i], -40, 0, badge(44, y - 8, 12, '', inks[i]) + X(72, y, e.label, fs(26), W, {fit: 160, e: 5}) + X(330, y, `${count(e.value, soft(part(t, AT[i], .6)))}%`, fs(29), inks[i], {a: 'end', fit: 90, e: 5})); }).join('') + over();
}});
