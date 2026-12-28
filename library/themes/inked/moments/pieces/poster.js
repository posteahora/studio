// A poster with the drawn speaker, pasted on a wall: Wanted, Today, On stage. A full screen.
// Props: title (a word), name, value (a sum or a date). times: the title, the sum.
import {piece} from '../../kit.js';

export const meta = {duration: 3.6, live: true, opens: true, shot: true, person: true, says: true};
export const defaults = {title: 'Wanted', name: 'Someone who edits fast', value: '$500'};

export const mount = piece(defaults, {beats: [.3, 1.4], draw(k, {title, name, value}, t) {
  const {is, look, scene, R, F, box, K, W, A, C, Y, P, H, D, blend, slam, g, inWindow, me, pane, T, words, small, wrap, tag, big, shout, dots, hatch, quake, focus, O, mid, black, rays, caps} = k, w = 268, h = 396, x = -w / 2, y = -h / 2, paper = is(blend(Y, W, .72), A, W, W), n = wrap(name, 21, 230, 2, small);
  return scene(t, {cy: 290, f: is(D, C)}) + g({x: 180, y: 288, turn: is(-3, -1, 2, -4)}, slam(t, .05, 0, 0, g({x: 7, y: 9}, F(box(x, y, w, h), K, {o: is(1, 1, .3, 1)})) + F([[x, y], [x + w * .3, y + 4], [x + w * .55, y - 3], [x + w, y + 2], [x + w - 4, y + h * .5], [x + w, y + h], [x + w * .6, y + h - 5], [x, y + h]], paper, {stroke: K, sw: 5}) + (black ? '' : dots(blend(paper, K, .1), y + 200, h - 204, 0, 4, {x: x + 6, w: w - 20}))) + slam(t, .3, 0, y + 48, T(0, y + 66, caps(title), 58, is(K, K, H, K), {a: 'middle', fit: w - 34})) + (t > .2 ? pane(box(x + 24, y + 84, w - 48, 200), (look === 'half' ? me(x + 24, y + 84, w - 48, 200) : (black ? R(x, y, w, h, W) + hatch(x, y, w, h, K, 10, 1.3, .6) : R(x, y, w, h, is(P, C))) + inWindow(x + 24, y + 90, w - 48, 194)), 5) : '') + n.rows.map((r, i) => words(small, 0, y + 310 + i * n.size * 1.08, r, n.size, K, {a: 'middle', fit: w - 24})).join('') + slam(t, 1.4, 0, y + h - 40, tag(0, y + h - 66, value, 44, {face: big, f: is(Y, Y, Y, P), h: 62, turn: -5, room: 230})) + [x + 14, x + w - 14].map(X => O(X, y + 14, 6, is(P, P, C, K), {stroke: K, sw: 3})).join(''));
}}, {shot: true});
