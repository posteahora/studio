// A program with its picture, stars and a button. Under the face.
// Props: images (one: its icon), name, text, stars, button.
import {piece} from '../../kit.js';

export const meta = {duration: 3.6, live: true, over: true};
export const defaults = {images: [], name: 'Menu in a link', text: 'for cafes and bakeries', stars: 5, button: 'Get'};

export const mount = piece(defaults, {draw(k, {name, text, stars, button}, t, {left}) {
  const {is, plate, shown, T, M, starry, range, tag, thrown, slam, bye, g, K, W, A, Y, P, H, big, pop} = k;
  return bye(left, thrown(t, .1, g({x: 180, y: 432, turn: is(-1.5, 0, -.8, -2)}, plate(-152, -50, 304, 100, is(K, A, W, W)) + shown(0, -142, -38, 76, 76, {slope: 0, how: 'colour'}) + T(-52, -14, name, 25, is(W, K, K, K), {fit: 194}) + M(-52, 9, text, 17.5, is(k.blend(W, K, .15), K, K, K), {fit: 190}) + range(Math.min(5, stars)).map(i => starry(-42 + i * 22, 28, 10.5, is(Y, Y, Y, P), 2.8)).join(''))) + slam(t, .6, 288, 466, tag(282, 446, button, 24, {face: big, f: is(Y, Y, Y, P), room: 110})));
}});
