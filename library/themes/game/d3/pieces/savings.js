// Coins put aside step by step until they reach the goal. A full screen.
// Props: title, items [{label, value}] (three to six: what has been gathered by then), goal (the figure of the goal), unit ("$" stands before the figure). times: when the first and the last are said.
import {shared} from '../../parts.js';

export const meta = {duration: 4.2, live: true, opens: true, says: true};
export const defaults = {title: 'A camera in five months', items: [{label: 'Jan', value: 90}, {label: 'Feb', value: 200}, {label: 'Mar', value: 290}, {label: 'Apr', value: 420}, {label: 'May', value: 520}], goal: 500, unit: '$'};

export const mount = shared(defaults, {beats: [.5, 2.3], draw(k, {title, items, goal, unit}, t) {
  const {scene, over, heading, R, D, N, W, Y, Y2, Y3, H, X, note, fs, low, look, part, soft, range, clip, pop, badge, confetti, count, wide, small, is, S} = k, list = items.slice(0, 6), n = list.length, aim = Number(goal) || 0, most = Math.max(aim, ...list.map(e => Number(e.value) || 0), .001), foot = is(500, 462, 454, 458, 458), top = low(title) + 92, high = foot - top, step = 304 / n, w = Math.min(54, step - 10), money = v => /^[$£¥]/.test(unit) ? `${unit}${v}` : `${v}${unit ? ` ${unit}` : ''}`, y = foot - high * aim / most, at = i => .5 + 1.8 * i / Math.max(1, n - 1), round = look === 'mobile' ? 6 : 0;
  // a pile is as tall as its figure; the coin on top is cut where the figure ends
  const pile = (x, h) => h < 2 ? '' : R(x - 4, foot - h - 4, w + 8, h + 8, N, round) + clip(x, foot - h, w, h, range(Math.ceil(h / 13) + 1).map(j => { const cy = foot - h + j * 13; return R(x, cy, w, 11, Y, round) + R(x, cy, w, 3, Y3, round) + R(x + w - 8, cy, 8, 11, Y2, round) + R(x, cy + 11, w, 2, N, 0, .75); }).join(''));
  return scene(t, {calm: true}) + heading(t, title) + (look === 'platformer' ? '' : D([[24, foot + 5], [336, foot + 5]], N, 7)) + list.map((e, i) => { const x = 28 + step * (i + .5), h = high * Math.max(0, Number(e.value) || 0) / most; return pile(x - w / 2, h * soft(part(t, at(i), .5))) + note(x, foot + is(38, 32, 32, 36, 34), e.label, 18, W, {a: 'middle', fit: step - 6}); }).join('')
    + (aim > 0 ? D([[28, y], [332, y]], N, 9, soft(part(t, .2, .5)), {o: .85}) + D([[28, y], [332, y]], look === 'platformer' ? W : H, 4, soft(part(t, .2, .5)), {dash: [12, 8]}) + pop(t, .5, 44, y - 26, badge(42, y - 26, 13, 'star', H) + X(66, y - 26 + fs(26) * is(.5, .3, .5, .36, .35), money(goal), fs(26), W, {fit: 130, e: 5})) : '') + (n && (Number(list[n - 1].value) || 0) >= aim ? confetti(t, at(n - 1) + .5, 28 + step * (n - .5), y, 24) : '') + pop(t, at(n - 1) + .5, 300, top - 36, X(332, foot - high * (Number(list[n - 1]?.value) || 0) / most - 20, money(list[n - 1]?.value ?? ''), fs(34), Y, {a: 'end', fit: 130, e: 6})) + over();
}});
