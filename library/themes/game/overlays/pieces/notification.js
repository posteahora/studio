// A message that arrives from an app or a client. Over the head.
// Props: name (who it is from), text, images (its sign; may be left out).
import {shared} from '../../parts.js';

export const meta = {duration: 3.4, live: true, over: true, tall: true, says: true};
export const defaults = {name: 'New order', text: 'Lemon cake for Saturday', images: []};

export const mount = shared(defaults, {draw(k, {name, text}, t) {
  const {plate, photo, clip, T, M, lines, wrap, ink, fs, ss, drop, g, shake, pad, is, small, soft, part, pop, badge, H} = k, s = 56, e = is(11, 14, 11, 12, 12), x = 24 + e + is(0, 0, 0, 0, 5), tx = x + s + 14, room = 336 - pad - tx, r = wrap(text, ss(20), room, 2, small), lead = is(1.55, 1, 1.55, 1.14, 1.14), h = Math.max(s + 2 * e, 52 + r.size * (1 + (r.rows.length - 1) * lead)), y = 88;
  return g({x: shake(t, .3, 5)}, k.slide(t, 0, 0, -190, plate(24, y, 312, h) + clip(x, y + e, s, s, photo(0, x, y + e, s, s, 1.2), is(0, 0, 0, 14, 0)) + T(tx, y + 32, name, fs(21), ink.hot, {fit: room}) + lines(M, tx, y + 42 + r.size * is(1, .74, 1, .86, .86), text, ss(20), ink.ink, {room, lead}), .34) + pop(t, .45, 332, y + 2, badge(332, y + 2, 12, 1, H)));
}}, {over: true});
