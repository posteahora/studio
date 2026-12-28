// How a figure grew from month to month: the way up, true to the figures, with its first and last value. A full screen.
// Props: title, items [{label, value}] (three to eight), unit. times: when the growth starts, when the last figure is said.
import {shared} from '../../parts.js';

export const meta = {duration: 4.4, live: true, opens: true, says: true};
export const defaults = {title: 'Orders grew every month', items: [{label: 'Mar', value: 12}, {label: 'Apr', value: 19}, {label: 'May', value: 24}, {label: 'Jun', value: 41}, {label: 'Jul', value: 58}], unit: ''};

export const mount = shared(defaults, {beats: [.5, 2.3], draw(k, {title, items, unit}, t) {
  const {scene, over, heading, D, N, Y, S, W, G, R, turf, block, badge, prize, note, X, fs, ease, along, part, pop, low, is, T, look, coin, blend, F, count, mix} = k, list = (items.length > 1 ? items : [...items, ...items]).slice(0, 8), n = Math.max(2, list.length), vals = list.map(e => Number(e.value) || 0), most = Math.max(...vals, .001), foot = 460, top = low(title) + 96, x0 = 52, x1 = 300, pts = vals.map((v, i) => [x0 + (x1 - x0) * i / (n - 1), foot - 14 - (foot - 14 - top) * v / most]);
  const way = look === 'platformer' || look === 'quest' || look === 'arcade' ? pts.flatMap((p, i) => i ? [[p[0], pts[i - 1][1]], p] : [p]) : pts, q = ease(t, .5, 1.8), seen = pts.map((_, i) => part(q, i / (n - 1) - .02, .05)), [hx, hy] = along(way, q);
  const posts = pts.map(([x, y], i) => seen[i] <= 0 ? '' : R(x - 2, y, 4, (foot - y) * seen[i], W, 0, .28)).join('');
  return scene(t, {calm: look === 'platformer'}) + heading(t, title) + posts + D([[28, foot], [332, foot]], look === 'mobile' ? N : W, 4, 1, {o: .7}) + D(way, N, 17, q, {cap: look === 'mobile' ? 'round' : 'butt'}) + D(way, Y, 9, q, {cap: look === 'mobile' ? 'round' : 'butt'})
    + pts.map(([x, y], i) => seen[i] <= 0 ? '' : pop(t, .5 + 1.8 * i / (n - 1), x, y, badge(x, y, i === n - 1 ? 14 : 8, '', i === n - 1 ? Y : S)) + note(x, foot + 28, list[i].label, 18, W, {a: 'middle', fit: (x1 - x0) / (n - 1) - 9})).join('')
    + pop(t, .55, pts[0][0], pts[0][1] - 26, X(pts[0][0], pts[0][1] - 24, `${vals[0]}${unit ? ` ${unit}` : ''}`, fs(24), W, {a: 'middle', fit: 90})) + (q < .97 && q > .02 ? prize(hx, hy - 26, .8, t) : '') + pop(t, 2.3, pts[n - 1][0], pts[n - 1][1] - 40, X(330, pts[n - 1][1] - 26, `${count(vals[n - 1], part(t, 2.3, .4))}${unit ? ` ${unit}` : ''}`, fs(50), Y, {a: 'end', fit: 150, e: 6})) + over();
}});
