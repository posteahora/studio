// Careful here: a plate that shakes once and stays. Under the face.
// Props: title (one or two words), text (up to eight words).
import {shared} from '../../parts.js';

export const meta = {duration: 3.4, live: true, over: true, tall: true, says: true};
export const defaults = {title: 'Careful', text: 'One long shot loses half of them'};

export const mount = shared(defaults, {draw(k, {title, text}, t) {
  const {plate, H, N, W, Y, on, T, M, lines, fs, ss, ink, g, shake, enter, pad, wrap, small, is, F, range, clip, R} = k, z = ss(21), lead = is(1.5, .98, 1.5, 1.08, 1.12), w = wrap(text, z, 312 - 2 * pad, 2, small), h = 62 + w.rows.length * w.size * lead, y = 488 - h, x = 24 + pad;
  return g({x: shake(t, .3, 7) + shake(t, .62, 4)}, enter(t, 0, plate(24, y, 312, h) + clip(24, y, 312, 38, R(24, y, 312, 38, H) + g({x: -(t * 24 % 34)}, range(14).map(i => F([[24 + i * 34, y + 38], [40 + i * 34, y + 38], [58 + i * 34, y], [42 + i * 34, y]], N, {o: .16})).join('')), is(0, 0, 0, 16, 0)) + T(180, y + 19 + fs(23) * is(.5, .28, .5, .36, .35), title, fs(23), on(H), {a: 'middle', fit: 270}) + lines(M, x, y + 46 + w.size, text, z, ink.ink, {room: 312 - 2 * pad, lead}), {y: y + h / 2}));
}}, {over: true});
