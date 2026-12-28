// Something reached, as a badge over the head.
// Props: title (one to three words), label (a word), sign.
import {piece} from '../../kit.js';

export const meta = {duration: 3, live: true, over: true, person: true};
export const defaults = {title: 'First sale', label: 'Done', sign: 'star'};

export const mount = piece(defaults, {draw(k, {title, label, sign: mark}, t, {left}) {
  const {is, burst, sign, slam, thrown, tag, big, sparks, bye, Y, P, W, K, on, plate, O, range, F, hash, clamp, part, g} = k;
  return bye(left, slam(t, .1, 74, 134, burst(74, 134, 50, 50, is(P, Y, Y, P), {n: 15, seed: 2}) + sign(mark, 74, 134, 38, on(is(P, Y, Y, P)), 6)) + sparks(t, .3, 74, 134, 60, 12, is(W, W, K, K)) + thrown(t, .4, tag(222, 98, title, 32, {face: big, f: is(K, k.A, W, W), room: 210}), {dx: 360}) + thrown(t, .6, tag(214, 148, label, 19, {f: is(Y, P, P, K)}), {dx: 360}));
}});
