// A table of records: three to five things in their order, the winner on top. A full screen.
// Props: title, items [{label, value}] (from the best to the last), unit. times: from the last place to the first.
import {shared} from '../../parts.js';

export const meta = {duration: 4.4, live: true, opens: true, says: true};
export const defaults = {title: 'What people save', items: [{label: 'Lists', value: 412}, {label: 'Mistakes', value: 290}, {label: 'Before and after', value: 178}, {label: 'Jokes', value: 64}], unit: ''};

export const mount = shared(defaults, {beats: [.4, .9, 1.4, 1.9, 2.4], draw(k, {title, items, unit}, t) {
  const {scene, over, heading, plate, badge, T, M, ink, fs, ss, low, enter, Y, Q, S, H, pad, sprite, pop, count, part, soft, gold, pixels, on, confetti, look, is} = k, list = items.slice(0, 5), n = list.length, y0 = low(title) + 32, h = Math.min(66, (490 - y0) / n - 14);
  return scene(t, {calm: true}) + heading(t, title) + list.map((e, i) => { const a = .4 + (n - 1 - i) * .5, y = y0 + i * (h + 14), top = i === 0, c = top ? on(Y) : ink.ink; return enter(t, a, plate(28, y, 304, h, top ? Y : undefined) + badge(28 + 34, y + h / 2, Math.min(17, h * .3), i + 1, top ? k.W : [S, S, H, Q, Q][i]) + M(94, y + h / 2 + ss(24) * is(.5, .3, .5, .36, .36), e.label, ss(22), c, {fit: 146}) + T(332 - pad, y + h / 2 + fs(28) * is(.5, .3, .5, .36, .35), `${count(e.value, soft(part(t, a + .1, .5)))}${unit ? ` ${unit}` : ''}`, fs(28), top ? c : ink.hot, {a: 'end', of: e.value, fit: 84}), {x: 180, y: y + h / 2, far: 1}); }).join('') + (t > .4 + (n - 1) * .5 + .4 ? pop(t, .4 + (n - 1) * .5 + .4, 318, y0 - 6, pixels ? sprite('cup', 318, y0 - 8, 3) : gold(318, y0 - 6, 20)) : '') + confetti(t, .4 + (n - 1) * .5 + .4, 180, y0, 24) + over();
}});
