// How people answered, as two bars that fill. Under the face.
// Props: question, items (two {label, value}, in per cent).
import {piece} from '../../kit.js';

export const meta = {duration: 3.6, live: true, over: true};
export const defaults = {question: 'Do you watch with sound?', items: [{label: 'No', value: 72}, {label: 'Yes', value: 28}]};

export const mount = piece(defaults, {draw(k, {question, items}, t, {left}) {
  const {is, tag, thrown, bye, poly, slant, R, F, outline, T, mid, K, W, Y, P, C, soft, part, g, box, dots, hatch, blend, black} = k, list = items.slice(0, 2);
  return bye(left, thrown(t, .1, tag(180, 370, question, 22)) + list.map((o, i) => { const y = 414 + i * 42, q = soft(part(t, .6 + i * .15, .8)), w = 300 * o.value / 100 * q, f = i ? is(W, W, W, W) : is(Y, Y, Y, P), shape = black ? [[34, y], [336, y], [328, y + 35], [26, y + 35]] : box(30, y, 300, 35); return thrown(t, .3 + i * .12, g({x: 4, y: 5}, F(shape, K, {o: is(1, 1, .35, 1)})) + poly(shape, R(20, y, 320, 40, is(blend(C, W, .75), k.A, blend(W, K, .14), blend(W, K, .16))) + R(20, y, w + 12, 40, f)) + k.line([[31 + w, y], [31 + w, y + 35]], K, 4) + outline(shape, 4) + T(44, y + 17 + mid(22), o.label, 22, K, {fit: 190}) + T(320, y + 17 + mid(22), `${Math.round(o.value * q)}%`, 22, K, {a: 'end'}), {dx: i ? 360 : -360}); }).join(''));
}});
