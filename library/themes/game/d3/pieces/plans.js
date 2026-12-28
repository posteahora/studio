// Two to four packages side by side: what each costs and how much is in it, counted in rewards. A full screen.
// Props: title, items [{label, value, price}] (value: how many of `of` it gives; price as it is written), of (3 to 6), best (the number of the one to take, from 1). times: when each is said.
import {shared} from '../../parts.js';

export const meta = {duration: 4.4, live: true, opens: true, says: true};
export const defaults = {title: 'Which plan to take', items: [{label: 'Trial', value: 1, price: '$0'}, {label: 'Studio', value: 4, price: '$29'}, {label: 'Agency', value: 5, price: '$90'}], of: 5, best: 2};
const AT = [.4, 1, 1.6, 2.2];

export const mount = shared(defaults, {beats: AT, draw(k, {title, items, of, best}, t) {
  const {scene, over, heading, plate, T, M, ink, fs, ss, low, enter, Y, pad, prize, range, part, g, land, on, is, R, O, look, blink, badge, pop, blend, N, W, pixels} = k, list = items.slice(0, 4), n = list.length, most = Math.max(1, Math.min(6, Math.round(Number(of) || 5))), y0 = low(title) + 34, h = Math.min(96, (494 - y0) / n - 16), last = AT[n - 1] + .7;
  return scene(t, {calm: true}) + heading(t, title) + list.map((e, i) => { const y = y0 + i * (h + 16), own = i === Number(best) - 1, lift = own ? part(t, last, .3) : 0, c = own && lift > 0 ? on(Y) : ink.ink, mid = y + h / 2; return enter(t, AT[i], g({at: [180, mid], s: 1 + .025 * land(lift)}, plate(28, y, 304, h, own && lift > 0 ? Y : undefined) + M(28 + pad, y + h * .32 + ss(24) * .3, e.label, ss(24), c, {fit: 150}) + range(most).map(j => { const x = 28 + pad + 13 + j * 29, yy = y + h * .72, q = j < (Number(e.value) || 0) ? part(t, AT[i] + .25 + j * .08, .25) : 0; return (pixels ? R(x - 5, yy - 5, 10, 10, c, 0, .3) : O(x, yy, 5, c, {o: .3})) + (q > 0 ? g({at: [x, yy], s: Math.max(.01, land(q))}, own && lift > 0 ? badge(x, yy, 9, '', is(N, k.S, N, k.H, N)) : prize(x, yy, .62, t, j)) : ''); }).join('') + T(332 - pad, mid + fs(38) * is(.5, .3, .5, .36, .35), e.price, fs(38), own && lift > 0 ? c : ink.hot, {a: 'end', fit: 104})), {x: 180, y: mid}); }).join('') + over();
}});
