// Two people talk: two to four lines in balloons, one side and the other. A full screen.
// Props: images (one or two: who talks, may be left out), title, items (the lines in turn), names (two). times: each line.
import {piece} from '../../kit.js';

export const meta = {duration: 5.2, live: true, says: true};
export const defaults = {title: 'How to say no', items: ['Can you do it by tonight?', 'I can by Thursday', 'And if we pay more?', 'Then I move another client'], names: ['Client', 'You']};

export const mount = piece(defaults, {beats: [.4, 1.4, 2.4, 3.4], draw(k, {title, items, names}, t) {
  const {is, look, scene, heading, low, wrap, small, words, plate, balloon, oval, pop, K, W, Y, C, P, D, A, H, path, on, mid, tag, blend} = k, list = items.slice(0, 4), n = list.length, top = low(title) + 34, step = (488 - top) / n, a = [.4, 1.4, 2.4, 3.4];
  const talk = (x, y, w, h, side, f) => { const r = Math.min(24, h / 2), l = x, e = x + w, b = y + h, d = `M${l + r} ${y}H${e - r}Q${e} ${y} ${e} ${y + r}V${b - r}Q${e} ${b} ${e - r} ${b}${side ? `H${e - 22}L${e - 6} ${b + 17}L${e - 50} ${b}` : ''}${side ? '' : `H${l + 50}L${l + 6} ${b + 17}L${l + 22} ${b}`}H${l + r}Q${l} ${b} ${l} ${b - r}V${y + r}Q${l} ${y} ${l + r} ${y}Z`; return (look === 'half' ? '' : k.g({x: 4, y: 5}, path(d, K))) + path(d, f, {stroke: K, sw: 4.5}); };
  return scene(t, {cy: 320, f: is(C, C), calm: look !== 'manga'}) + heading(t, title) + list.map((s, i) => { const side = i % 2, f = side ? is(Y, Y, Y, K) : W, o = wrap(s, 23, 212, 2, small), ww = Math.max(...o.rows.map(r => k.wide(r, o.size, small))) + 40, h = o.rows.length * o.size * 1.1 + 24, y = top + i * step + 4, x = side ? 332 - ww : 28; return pop(t, a[i], side ? 310 : 50, y + h, talk(x, y, ww, h, side, f) + o.rows.map((r, j) => words(small, x + 20, y + 12 + o.size * (.82 + j * 1.1), r, o.size, on(f), {fit: 250})).join('') + (i < 2 && names[i] ? tag(side ? 332 - 34 : 28 + 34, y - 21, names[i], 14, {f: is(K, D, P, P), room: 100}) : '')); }).join('');
}});
