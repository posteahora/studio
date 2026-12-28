// So many out of ten, as a row of faces: the ones who do and the ones who do not. A full screen.
// Props: value, of (up to 12), label. times: the figure.
import {piece} from '../../kit.js';

export const meta = {duration: 3.8, live: true, opens: true, says: true};
export const defaults = {value: 3, of: 10, label: 'watch to the end'};

export const mount = piece(defaults, {beats: [.3], draw(k, {value, of, label}, t) {
  const {is, scene, shout, tag, pop, slam, O, path, K, W, Y, P, C, blend, range, g, oval, line, quake} = k, n = Math.min(12, of), cols = n > 8 ? 5 : 4, rows = Math.ceil(n / cols), gap = Math.min(66, 300 / cols), y0 = 316;
  const face = (x, y, yes, i) => g({x, y, turn: is(i % 2 ? 6 : -6, 0, i % 2 ? 5 : -5, 0)}, O(3, 4, 26, K) + O(0, 0, 26, yes ? is(Y, Y, Y, P) : is(blend(P, K, .4), blend(C, W, .55), W, W), {stroke: K, sw: 4.5}) + (yes ? oval(-9, -5, 3.4, 5.4, K) + oval(9, -5, 3.4, 5.4, K) + path('M-13 6C-8 18 8 18 13 6Z', W, {stroke: K, sw: 3.6}) : line([[-14, -6], [-5, -6]], K, 3.6, 1, {cap: 'round'}) + line([[5, -6], [14, -6]], K, 3.6, 1, {cap: 'round'}) + line([[-8, 11], [8, 11]], K, 3.6, 1, {cap: 'round'})));
  return scene(t, {cy: 200, f: is(P, C)}) + g(quake(t, .45), slam(t, .3, 180, 170, g({x: 180, y: 170, turn: is(-5, 0, -2, -6)}, shout(0, 34, `${value}/${of}`, 104, Y, {a: 'middle', fit: 290})))) + slam(t, .7, 180, 250, tag(180, 230, label, 26)) + range(n).map(i => { const row = Math.floor(i / cols), here = Math.min(cols, n - row * cols), x = 180 + (i % cols - (here - 1) / 2) * gap, y = y0 + row * 64; return pop(t, 1 + i * .07, x, y, face(x, y, i < value, i)); }).join('');
}});
