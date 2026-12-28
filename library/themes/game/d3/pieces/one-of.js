// So many out of ten: ten rewards, and only some of them light up. A full screen.
// Props: value, of (up to 20), label (a short line). times: when the figure is said.
import {shared} from '../../parts.js';

export const meta = {duration: 3.8, live: true, opens: true, says: true};
export const defaults = {value: 3, of: 10, label: 'watch to the end'};

export const mount = shared(defaults, {beats: [1], draw(k, {value, of, label}, t) {
  const {scene, over, range, prize, g, X, fs, lines, W, Y, N3, is, look, pop, land, part, slide, plate, R, O, F, pixels, ink} = k, n = Math.max(2, Math.min(20, Math.round(Number(of) || 10))), v = Math.max(0, Math.min(n, Number(value) || 0)), cols = n > 10 ? 5 : n > 6 ? 5 : n, rows = Math.ceil(n / cols), u = Math.min(58, 290 / cols), y0 = 268;
  return scene(t, {calm: true}) + pop(t, .1, 180, 170, X(180, 128 + fs(100) * is(.86, .62, .86, .72, .74), `${v}/${n}`, fs(100), look === 'arcade' ? Y : W, {a: 'middle', fit: 236, e: 7})) + plate(180 - cols * u / 2 - 8, y0 - 12, cols * u + 16, rows * u + 24, look === 'mobile' ? k.S3 : k.N2) + range(n).map(i => { const x = 180 + (i % cols - (cols - 1) / 2) * u, y = y0 + (Math.floor(i / cols) + .5) * u, on = i < v, q = part(t, 1 + i * .16, .35); return (pixels ? R(x - 9, y - 9, 18, 18, N3) : O(x, y, 11, k.Q, {o: .5})) + (on && q > 0 ? g({at: [x, y], s: Math.max(.01, land(q))}, prize(x, y, u / 46, t, i)) : ''); }).join('') + slide(t, 1.4, 0, 30, lines(X, 180, y0 + rows * u + 62, label, is(24, 46, 24, 36, 44), W, {a: 'middle', room: 304, e: 5})) + over();
}});
