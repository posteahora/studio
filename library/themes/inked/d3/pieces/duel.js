// Two figures as two balloons, each as large as its value. A full screen.
// Props: title, items (two {label, value}), unit, best. times: the first and the second.
import {piece} from '../../kit.js';

export const meta = {duration: 4, live: true, opens: true, says: true};
export const defaults = {title: 'Views in a week', items: [{label: 'Photo', value: 320}, {label: 'Reel', value: 2100}], unit: '', best: 2};

export const mount = piece(defaults, {beats: [.4, 1.4], draw(k, {title, items, unit, best}, t) {
  const {is, scene, heading, low, balloon, burst, T, M, mid, pop, slam, K, W, Y, C, P, on, quake, g, sparks} = k, two = items.slice(0, 2), most = Math.max(...two.map(o => o.value)), top = low(title) + 20, r = o => Math.max(52, 118 * Math.sqrt(o.value / most)), R = two.map(r), num = v => Number(v).toLocaleString('en-US').replaceAll(',', ' ');
  const at = [[34 + R[0], Math.min(476, top + 60 + R[0])], [326 - R[1], Math.max(top + 24 + R[1], 474 - R[1])]]; if (R[0] > R[1]) at[0][1] = Math.max(top + 14 + R[0], 300), at[1][1] = 474 - R[1];
  return scene(t, {cy: 340, f: is(C, C)}) + heading(t, title) + g(quake(t, 1.6, 7), two.map((o, i) => { const [x, y] = at[i], win = i === best - 1, a = i ? 1.4 : .4, z = R[i] * .46, f = win ? is(Y, Y, Y, P) : W; return slam(t, a, x, y, (win ? burst(x, y, R[i] * 1.02, R[i] * .98, f, {n: 21, seed: 5}) : balloon(x, y, R[i], R[i] * .84, x - R[i] * .5, y + R[i] * 1.2, f)) + T(x, y + mid(z) - 4, num(o.value) + unit, z, on(f), {a: 'middle', fit: R[i] * 1.5}) + M(x, y + z * .42 + 20, o.label, Math.max(19, R[i] * .22), on(f), {a: 'middle', fit: R[i] * 1.4})) + (win ? sparks(t, a + .2, x, y, R[i], 16, is(K, W, K, K)) : ''); }).join(''));
}});
