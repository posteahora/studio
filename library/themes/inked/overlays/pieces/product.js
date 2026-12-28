// The thing you sell: its picture, name and price. Under the face.
// Props: images (one), name, price, kind (a word, may be left out).
import {piece} from '../../kit.js';

export const meta = {duration: 3.4, live: true, over: true};
export const defaults = {images: [], name: 'Handmade cup', price: '$24', kind: 'New'};

export const mount = piece(defaults, {draw(k, {name, price, kind}, t, {left}) {
  const {is, shown, plate, T, M, wrap, small, big, words, thrown, slam, tag, bye, badge, K, W, A, Y, P, H, g, on} = k, w = wrap(name, 23, 164, 2, small);
  return bye(left, thrown(t, .1, g({x: 180, y: 432, turn: is(-1.6, 0, -.8, -2)}, plate(-152, -54, 304, 108, is(K, A, W, W)) + w.rows.map((r, i) => M(-24, -20 + i * w.size * 1.08, r, w.size, is(W, K, K, K), {fit: 166})).join('') + T(-24, 38, price, 34, is(Y, H, H, P), {fit: 160}))) + thrown(t, .25, shown(0, 34, 376, 108, 112, {turn: is(-5, -3, -4, -4), slope: 0}), {dx: 0, dy: 260}) + (kind ? slam(t, .6, 48, 374, tag(54, 356, kind, 17, {f: is(P, P, P, P), turn: -8})) : ''));
}});
