// A sentence with a gap and the words to choose from; the right one flies in. A full screen.
// Props: title, text (with ___ for the gap), items (two or three), right (its number). times: the sentence, then the answer.
import {piece} from '../../kit.js';

export const meta = {duration: 4.6, live: true, says: true};
export const defaults = {title: 'Which word fits?', text: 'She ___ coffee every morning', items: ['drink', 'drinks', 'drank'], right: 2};

export const mount = piece(defaults, {beats: [.3, 2.8], draw(k, {title, text, items, right}, t) {
  const {is, scene, heading, low, balloon, wrap, T, words, small, big, K, W, Y, C, P, H, D, tag, tagWide, pop, slam, glide, part, g, range, mid, line, sparks, on, soft} = k, list = items.slice(0, 3), answer = list[(right || 1) - 1], full = text.replace(/_+/, answer), room = 256, cy = 278;
  let z = 33, rows; const lay = () => { rows = [[]]; let x = 0; for (const word of text.split(/\s+/)) { const gap = /_{2,}/.test(word), s = gap ? answer : word, w = k.wide(s, z, big) + (gap ? 16 : 0); if (x && x + w > room) { rows.push([]); x = 0; } rows.at(-1).push({s, w, x, gap}); x += w + z * .3; } }; lay(); while (rows.length > 3 && z > 20) { z -= 2; lay(); }
  const lead = z * 1.36, q = glide(part(t, 2.8, .4)); let spot = [180, cy];
  const text_ = rows.map((row, i) => { const w = row.at(-1).x + row.at(-1).w, y = cy + (i - (rows.length - 1) / 2) * lead; return row.map(o => { const x = 180 - w / 2 + o.x; if (o.gap) { spot = [x + o.w / 2, y]; return line([[x, y + z * .5], [x + o.w, y + z * .5]], K, 4); } return T(x, y + mid(z), o.s, z, K, {fit: 400}); }).join(''); }).join('');
  const widths = list.map(s => Math.max(76, tagWide(s, 26, small))), sum = widths.reduce((a, b) => a + b, 0) + 12 * (list.length - 1), scale = Math.min(1, 312 / sum); let x = 180 - sum * scale / 2;
  return scene(t, {cy, f: is(C, C)}) + heading(t, title) + pop(t, .3, 180, cy, balloon(180, cy, 156, 26 + rows.length * lead * .6, 108, 396) + text_) + list.map((s, i) => { const w = widths[i] * scale, cx = x + w / 2; x += w + 12 * scale; const yes = i === (right || 1) - 1, X = yes ? k.mix(cx, spot[0], q) : cx, Q = yes ? k.mix(452, spot[1], q) : 452; return g({o: !yes && q > 0 ? 1 - .5 * q : 1}, pop(t, .7 + i * .14, X, Q, yes && q >= 1 ? T(spot[0], spot[1] + mid(z), s, z, H, {a: 'middle', fit: 300}) : tag(X, Q - 23, s, 26 * scale, {f: yes && q > 0 ? Y : is(K, W, W, K), h: 46}))); }).join('') + sparks(t, 3.2, ...spot, 46, 10, P);
}});
