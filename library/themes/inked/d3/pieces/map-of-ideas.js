// Ideas laid out on two scales, so that the best corner is seen. A full screen.
// Props: title, ends (left, right, bottom, top), items ({label, x, y}, 0 to 10), best (its number). times: each idea.
import {piece} from '../../kit.js';

export const meta = {duration: 4.4, live: true, opens: true, says: true};
export const defaults = {title: 'What to film first', ends: ['slow', 'quick', 'few clients', 'many clients'], items: [{label: 'Vlog', x: 2, y: 3}, {label: 'Reviews', x: 7.5, y: 8}, {label: 'Trends', x: 8, y: 2.5}], best: 2};

export const mount = piece(defaults, {beats: [.6, 1.2, 1.8, 2.4], draw(k, {title, ends, items, best}, t) {
  const {is, scene, heading, low, plate, F, box, line, note, tag, slam, K, W, A, Y, C, P, blend, dots, clip, part, sparks, small, M, g, big} = k, list = items.slice(0, 4), top = low(title) + 44, foot = 448, x0 = 32, x1 = 328, X = v => x0 + 16 + (x1 - x0 - 32) * v / 10, Q = v => foot - 14 - (foot - top - 28) * v / 10, mx = (x0 + x1) / 2, my = (top + foot) / 2, q = part(t, .15, .4);
  return scene(t, {cy: 320, calm: true, f: is(C, C)}) + heading(t, title) + plate(x0, top, x1 - x0, foot - top, is(W, A, W, W)) + F(box(mx, top + 2, x1 - mx - 3, my - top), is(blend(Y, W, .35), blend(Y, W, .3), blend(Y, W, .4), blend(P, W, .72))) + clip(mx, top, x1 - mx - 3, my - top, dots(blend(is(Y, Y, Y, P), W, .1), top, my - top, 0, 4, {p: 11, x: mx, w: x1 - mx})) + line([[x0 + 4, my], [x1 - 4, my]], K, 4, q) + line([[mx, foot - 4], [mx, top + 4]], K, 4, q) + note(x0, foot + 26, ends[0], 20, undefined, { fit: 140}) + note(x1, foot + 26, ends[1], 20, undefined, {a: 'end', fit: 140}) + M(mx + 9, top + 22, ends[3], 17, K, {fit: 130}) + M(mx + 9, foot - 10, ends[2], 17, K, {fit: 130})
    + list.map((o, i) => { const hot = i === best - 1, x = Math.max(82, Math.min(278, X(o.x))), y = Q(o.y); return slam(t, .6 + i * .6, x, y, tag(x, y - 21, o.label, hot ? 27 : 23, {face: big, f: hot ? is(P, Y, P, P) : is(K, W, C, K), room: 130, turn: is([-4, 3, -2, 4][i], 0, [-3, 2, -2, 3][i], -4)})) + (hot ? sparks(t, .8 + i * .6, x, y, 64, 11) : ''); }).join('');
}});
