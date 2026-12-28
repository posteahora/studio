// Save this one: a flag that is pressed into the corner. Under the face.
// Props: text, note. times: when it is said.
import {piece} from '../../kit.js';

export const meta = {duration: 3.2, live: true, over: true};
export const defaults = {text: 'Save this one', note: 'you will need it on Monday'};

export const mount = piece(defaults, {beats: [.1], draw(k, {text, note}, t, {left}) {
  const {is, tag, slam, thrown, bye, path, g, big, K, W, Y, P, sparks, starry, soft, part} = k, f = is(P, Y, P, P);
  return bye(left, thrown(t, .1, tag(204, 398, text, 32, {face: big, f: is(Y, k.A, W, W), room: 240, h: 56}), {dx: 360}) + slam(t, .4, 56, 424, g({x: 56, y: 424, turn: -8 + 4 * Math.sin(t * 4)}, g({x: 5, y: 6}, path('M-22 -40H22V38L0 20L-22 38Z', K)) + path('M-22 -40H22V38L0 20L-22 38Z', f, {stroke: K, sw: 6}) + starry(0, -12, 13, is(W, W, W, W), 3))) + sparks(t, .6, 56, 424, 48, 11, is(W, W, K, K)) + thrown(t, .6, tag(204, 460, note, 18, {room: 240}), {dx: 0, dy: 150}));
}});
