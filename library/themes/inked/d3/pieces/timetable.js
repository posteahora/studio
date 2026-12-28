// What is done in which week: bars on a grid. A full screen.
// Props: title, items ({label, from, to}, two to five), columns (their names). times: each bar.
import {piece} from '../../kit.js';

export const meta = {duration: 4.4, live: true, opens: true, says: true};
export const defaults = {title: 'A launch in four weeks', items: [{label: 'Script', from: 1, to: 1}, {label: 'Filming', from: 2, to: 3}, {label: 'Editing', from: 3, to: 4}, {label: 'Ads', from: 4, to: 4}], columns: ['1', '2', '3', '4']};

export const mount = piece(defaults, {beats: [.4, .9, 1.4, 1.9, 2.4], draw(k, {title, items, columns}, t) {
  const {is, scene, heading, low, plate, line, M, words, small, mid, K, W, A, Y, C, P, on, opened, part, blend, sized, T} = k, list = items.slice(0, 5), n = list.length, m = columns.length, top = low(title) + 64, x = 30, w = 300, cw = w / m, step = Math.min(66, (474 - top) / n), fills = is([Y, P, C, W, Y], [Y, W, C, Y, W], [Y, C, P, W, Y], [K, P, W, P, K]);
  return scene(t, {cy: 330, calm: true, f: is(C, C)}) + heading(t, title) + plate(x, top - 34, w, 34 + n * step + 6, is(W, A, W, W)) + columns.map((s, i) => T(x + cw * (i + .5), top - 9, s, 23, K, {a: 'middle', fit: cw - 6}) + (i ? line([[x + cw * i, top - 30], [x + cw * i, top + n * step]], K, 2, 1, {dash: [3, 6]}) : '')).join('') + line([[x + 2, top], [x + w - 2, top]], K, 4) + list.map((o, i) => { const X = x + cw * (o.from - 1) + 4, ww = cw * (o.to - o.from + 1) - 8, y = top + i * step + 9, h = step - 16, f = fills[i], z = Math.min(23, h * .56), inside = k.wide(o.label, z, small) < ww - 12, left = !inside && X > 190; return opened(part(t, .4 + i * .5, .35), k.F([[X + 3, y + 4], [X + ww + 3, y + 4], [X + ww + 3, y + h + 4], [X + 3, y + h + 4]], K) + k.F([[X, y], [X + ww, y], [X + ww, y + h], [X, y + h]], f, {stroke: K, sw: 4}) + words(small, inside ? X + ww / 2 : left ? X - 8 : X + ww + 8, y + h / 2 + mid(z), o.label, z, inside ? on(f) : K, {a: inside ? 'middle' : left ? 'end' : 'start', fit: inside ? ww - 8 : 150}), {y: y - 6, h: h + 14}); }).join('');
}});
