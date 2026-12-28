// Where a thing stands between two ends: a needle that swings to its zone (cheap, fair, dear). A full screen.
// Props: title, value (0 to 100, the place of the needle), items (two to five zones, from the left), note (may be left out). times: when the zone is said.
import {shared} from '../../parts.js';

export const meta = {duration: 3.8, live: true, opens: true, says: true};
export const defaults = {title: 'Is your price fair?', value: 72, items: ['cheap', 'fair', 'dear'], note: 'ask three clients first'};

export const mount = shared(defaults, {beats: [.9], draw(k, {title, value, items, note: small}, t) {
  const {scene, over, heading, F, O, R, N, N3, W, Y, H, S, G, note, land, part, range, clamp, low, said, enter, look, pixels, block, g, lit, fs, mix, slide} = k, list = items.slice(0, 5), n = list.length, v = clamp(Number(value) / 100 || 0), swing = t < .5 ? .5 * land(part(t, .1, .4)) * v : mix(.5 * v, v, land(part(t, .9, .7))) + (t > 1.6 ? .006 * Math.sin(t * 9) : 0), own = Math.min(n - 1, Math.floor(v * n)), cx = 180, cy = Math.max(366, low(title) + 200), r = 118, inks = n === 2 ? [S, H] : [S, G, H, Y, S], hot = t > 1.3;
  const at = (q, d) => [cx - Math.cos(Math.PI * q) * d, cy - Math.sin(Math.PI * q) * d], arc = (a, b, r1, r2) => [...range(9).map(i => at(mix(a, b, i / 8), r2)), ...range(9).map(i => at(mix(b, a, i / 8), r1))], cells = pixels ? 5 : 1;
  const zones = list.map((_, i) => range(cells).map(j => { const w = 1 / n / cells, a = i / n + j * w, on = !hot || i === own, c = on ? inks[i] : N3, big = hot && i === own ? 6 : 0; if (!pixels) return F(arc(a + .006, a + w - .006, r - 20, r + 20 + big), c) + F(arc(a + .02, a + w - .02, r + 8, r + 14), lit(c), {o: .6}); const [x, y] = at(a + w / 2, r); return look === 'arcade' ? R(x - 10 - big / 3, y - 10 - big / 3, 20 + big * .66, 20 + big * .66, c) : block(x - 9, y - 9, 18, 18, c, 3); }).join('')).join('');
  const tip = at(swing, r - 26), side = d => { const a = Math.PI * swing; return [cx + Math.sin(a) * d, cy - Math.cos(a) * d]; };
  return scene(t, {calm: true}) + heading(t, title) + (pixels && look !== 'arcade' ? F(arc(-.05, 1.05, r - 20, r + 20), N, {o: .9}) : look === 'arcade' ? '' : F(arc(-.02, 1.02, r - 27, r + 32), N)) + zones + F([side(9), tip, side(-9)], W, {stroke: N, sw: 10, under: true}) + O(cx, cy, 15, N) + (pixels ? R(cx - 8, cy - 8, 16, 16, Y) : O(cx, cy, 9, Y))
    + slide(t, .3, 0, 16, note(cx - r, cy + 40, list[0], 19, W, {a: 'middle', fit: 104}) + note(cx + r, cy + 40, list[n - 1], 19, W, {a: 'middle', fit: 104})) + enter(t, 1.3, said(cx, cy + 34, list[own], fs(30), {f: Y, room: 124}), {x: cx, y: cy + 60}) + (small ? slide(t, 1.8, 0, 20, note(180, Math.min(492, cy + 118), small, 20, look === 'arcade' ? S : W, {a: 'middle', fit: 304})) : '') + over();
}});
