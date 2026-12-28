// Marks out of ten for several things. A full screen.
// Props: title, items ({label, value}, two to five), of. times: each mark.
import {piece} from '../../kit.js';

export const meta = {duration: 4.2, live: true, opens: true, says: true};
export const defaults = {title: 'What sells a reel', items: [{label: 'First line', value: 9}, {label: 'Light', value: 6}, {label: 'Sound', value: 8}, {label: 'Effects', value: 3}], of: 10};

export const mount = piece(defaults, {beats: [.3, .7, 1.1, 1.5, 1.9], draw(k, {title, items, of}, t) {
  const {is, scene, heading, low, note, T, F, pop, range, K, W, Y, C, P, blend, big, slant} = k, list = items.slice(0, 5), n = list.length, top = low(title) + 36, step = Math.min(82, (486 - top) / n), many = Math.min(10, of), w = 296 / many;
  return scene(t, {cy: 320, calm: true, f: is(C, C)}) + heading(t, title) + list.map((o, i) => { const y = top + i * step, top_ = o.value >= Math.max(...list.map(v => v.value)); return note(32, y + 16, o.label, 24, undefined, {fit: 220}) + note(328, y + 16, `${o.value}`, 28, undefined, {a: 'end', face: big}) + range(many).map(j => { const yes = j < o.value, x = 32 + j * w; return pop(t, .3 + i * .4 + j * .05, x + w / 2, y + 40, F(slant(x + 2 + 2, y + 27 + 3, w - 6, 24, is(4, 0, 0, 5)), K) + F(slant(x + 2, y + 27, w - 6, 24, is(4, 0, 0, 5)), yes ? top_ ? is(Y, Y, Y, P) : is(P, W, C, blend(P, W, .5)) : is(blend(C, K, .45), blend(C, K, .35), W, W), {stroke: K, sw: 3.4})); }).join(''); }).join('');
}});
