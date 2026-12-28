// One thing as a find: its picture, name and price. Under the face.
// Props: images (one), name, price (may be left out), kind (one word over the name).
import {shared} from '../../parts.js';

export const meta = {duration: 3.6, live: true, over: true, tall: true, says: true};
export const defaults = {images: [], name: 'Handmade cup', price: '$24', kind: 'New'};

export const mount = shared(defaults, {draw(k, {name, price, kind}, t) {
  const {plate, photo, clip, enter, M, ink, fs, ss, lines, pad, is, soft, part, T, R, N, g, W, small, ease} = k, y = 384, h = 104, e = is(8, 13, 7, 8, 8), s = h - 2 * e, x = 24 + e + (k.look === 'world' ? 4 : 0) + s + 14, room = 336 - pad - x, shine = part(t, 1, .5);
  return enter(t, 0, plate(24, y, 312, h) + clip(x - 14 - s, y + e, s, s, photo(0, x - 14 - s, y + e, s, s, 1.35 - .2 * soft(part(t, .1, 2))) + (shine > 0 && shine < 1 ? g({x: 200 * shine}, k.F([[x - s - 80, y + h], [x - s - 40, y], [x - s - 20, y], [x - s - 60, y + h]], W, {o: .5})) : ''), is(0, 0, 0, 12, 0)) + M(x, y + 28, kind, ss(16), ink.hot, {fit: room}) + lines(T, x, y + 54, name, fs(25), ink.ink, {room, lead: is(1.35, .9, 1.35, 1, .95), most: price ? 1 : 2}) + (price ? T(x, y + h - 15, price, fs(29) * ease(t, .5, .01), ink.hot, {fit: room}) : ''), {y: y + h / 2});
}}, {over: true});
