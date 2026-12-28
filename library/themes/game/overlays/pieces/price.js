// The price in a shop window: the old one is struck, the new one lands. Under the face.
// Props: name, old (may be left out), price.
import {shared} from '../../parts.js';

export const meta = {duration: 3.4, live: true, over: true, tall: true, says: true};
export const defaults = {name: 'Course for beginners', old: '$120', price: '$79'};

export const mount = shared(defaults, {draw(k, {name, old, price}, t) {
  const {plate, badge, T, M, ink, fs, ss, enter, part, pad, pop, drop, R, H, Y, on, wide, word, look, small, N, is} = k, b = fs(38), bw = Math.min(150, wide(price, b) + 34), bx = 336 - pad - bw + 4, oz = ss(24), ow = Math.min(110, wide(old ?? '', oz, small)), x = 24 + pad;
  return enter(t, 0, plate(24, 392, 312, 96) + badge(x + 18, 421, 18, 'cart') + M(x + 48, 429, name, ss(21), ink.ink, {fit: 288 - 2 * pad - 24}) + (old ? M(x + 2, 470, old, oz, ink.dim, {fit: 110}) + R(x - 2, 470 - oz * .42, (ow + 8) * part(t, .7, .25), 4, H) : ''), {y: 440}) + drop(t, 1, k.plate(bx, 444, bw, 48, Y) + T(bx + bw / 2 + is(0, 0, 0, 0, 3), 468 + b * is(.42, .3, .42, .36, .35), price, b, on(Y), {a: 'middle', fit: bw - 20}), {far: 260, d: .36});
}}, {over: true});
