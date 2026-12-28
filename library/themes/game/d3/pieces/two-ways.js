// The same time spent in two ways: two lines that part from one point, true to their figures. A full screen.
// Props: title, items [{label, from, value}] (two: what each comes to), start (the figure both begin with), unit. times: when each end is said.
import {shared} from '../../parts.js';

export const meta = {duration: 4.2, live: true, opens: true, says: true};
export const defaults = {title: 'After three months', items: [{label: 'one reel a month', value: 140}, {label: 'three a week', value: 900}], start: 100, unit: ''};

export const mount = shared(defaults, {beats: [.6, 1.6], draw(k, {title, items, start, unit}, t) {
  const {scene, over, heading, D, N, W, Y, S, Q, X, note, fs, ease, along, prize, badge, pop, low, range, look, pixels, count, part} = k, [a, b] = [items[0] ?? {}, items[1] ?? {}], from = Number(start) || 0, most = Math.max(from, Number(a.value) || 0, Number(b.value) || 0, .001), foot = 456, top = low(title) + 90, y = v => foot - (foot - top) * v / most;
  const way = v => { const p = range(9).map(i => { const q = i / 8; return [48 + 236 * q, y(from + ((Number(v) || 0) - from) * q ** 1.7)]; }); return pixels ? p.flatMap((e, i) => i ? [[e[0], p[i - 1][1]], e] : [e]) : p; }, cap = {cap: pixels ? 'butt' : 'round'}, wa = way(a.value), wb = way(b.value), qa = ease(t, .6, .9), qb = ease(t, 1.6, 1), [hx, hy] = along(wb, qb), word = v => `${v}${unit ? ` ${unit}` : ''}`, ya = Math.min(y(Number(a.value) || 0) - 18, foot - 40), yb = y(Number(b.value) || 0);
  return scene(t, {calm: true}) + heading(t, title) + range(4).map(i => D([[28, foot - i * (foot - top) / 3], [332, foot - i * (foot - top) / 3]], W, 2, 1, {dash: [6, 8], o: .3})).join('') + D(wa, N, 15, qa, cap) + D(wa, k.blend(Q, W, .2), 7, qa, cap) + D(wb, N, 17, qb, cap) + D(wb, Y, 9, qb, cap) + badge(48, y(from), 10, '', S) + (qb > .02 && qb < 1 ? prize(hx, hy - 22, .8, t) : '') + pop(t, 1.4, 300, ya, X(332, ya, word(a.value), fs(28), W, {a: 'end', fit: 100}) + note(332, foot + 30, a.label, 19, W, {a: 'end', fit: 240})) + pop(t, 2.5, 290, yb, X(332, yb - 22, word(count(b.value, part(t, 2.5, .4))), fs(50), Y, {a: 'end', fit: 170, e: 6}) + note(250, yb + 4, b.label, 19, W, {a: 'end', fit: 190})) + over();
}}, {exact: ['items']});
