// Which day of how many, over the head.
// Props: label, value, of, note.
import {piece} from '../../kit.js';

export const meta = {duration: 3, live: true, over: true, person: true};
export const defaults = {label: 'Day', value: 7, of: 30, note: 'without sugar'};

export const mount = piece(defaults, {draw(k, {label, value, of, note}, t, {left}) {
  const {is, plate, F, R, T, M, K, W, Y, P, A, slam, thrown, tag, bye, g, box, big, line, on, dots, blend} = k, f = is(P, Y, P, P);
  return bye(left, slam(t, .1, 100, 132, g({x: 100, y: 132, turn: is(-5, -2, -4, -5)}, plate(-54, -46, 108, 96, W) + F(box(-54, -46, 108, 30), f, {stroke: K, sw: 4}) + [-28, 28].map(x => line([[x, -56], [x, -38]], K, 7, 1, {cap: 'round'})).join('') + M(0, -24, label, 20, on(f), {a: 'middle', fit: 90}) + T(0, 38, value, 50, K, {a: 'middle', fit: 90}))) + thrown(t, .35, tag(232, 98, `/ ${of}`, 31, {face: big, f: is(Y, A, W, W), room: 140}), {dx: 360}) + thrown(t, .5, tag(236, 150, note, 19, {f: is(K, Y, Y, K), room: 176}), {dx: 360}));
}});
