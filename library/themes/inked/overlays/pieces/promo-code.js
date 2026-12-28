// A code to type in and what it gives. Under the face.
// Props: value, code, note. times: the code.
import {piece} from '../../kit.js';

export const meta = {duration: 3.4, live: true, over: true, says: true};
export const defaults = {value: '-20%', code: 'HOLA20', note: 'until Sunday'};

export const mount = piece(defaults, {beats: [.4], draw(k, {value, code, note}, t, {left}) {
  const {is, burst, plate, T, mid, slam, thrown, tag, bye, line, K, W, Y, P, H, A, on, g, big, sparks} = k, f = is(P, Y, P, P);
  return bye(left, thrown(t, .4, g({x: 210, y: 424, turn: is(-2, 0, -1, -3)}, plate(-122, -32, 246, 64, is(W, A, W, W)) + line([[-78, -22], [110, -22], [110, 22], [-78, 22]], K, 2.5, 1, {dash: [7, 6]}) + T(20, mid(34), code, 34, H, {a: 'middle', fit: 168})), {dx: 360}) + slam(t, .1, 84, 424, burst(84, 424, 62, 54, f, {n: 15, seed: 4}) + T(84, 424 + mid(33), value, 33, on(f), {a: 'middle', fit: 88})) + sparks(t, .3, 84, 424, 62, 10, is(W, W, K, K)) + slam(t, .9, 220, 474, tag(222, 460, note, 18, {f: is(K, K, Y, K), room: 200})));
}});
