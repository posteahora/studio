// The way players show their screen: the picture large, the speaker in a window in the corner. For showing a page, a dish, a room.
// Props: images (one), words (what is seen). times: when it is said.
import {shared} from '../../parts.js';

export const meta = {duration: 4.2, live: true, opens: true, says: true};
export const defaults = {images: [], words: 'This is the kitchen after'};

export const mount = shared(defaults, {beats: [.9], draw(k, {words}, t, {left}) {
  const {photo, over, frame, room, stay, bye, plate, M, lines, ink, enter, ss, is, R, small, pad, wrap} = k, q = stay(t, .1, .55, left), [x, y, w, h] = room([206, 312, 122, 134], q), z = ss(24), r = wrap(words, z, 168 - 2 * pad, 3, small), lead = is(1.5, .98, 1.5, 1.18, 1.14), high = r.rows.length * r.size * lead + is(30, 28, 30, 26, 26);
  return photo(0, 0, 0, 360, 640, 1.02 + .02 * t) + bye(left, enter(t, .9, plate(24, 450 - high, 168, high) + lines(M, 24 + pad, 450 - high + r.size * is(1.3, .8, 1.3, 1.02, 1) + 13, words, z, ink.ink, {room: 168 - 2 * pad, most: 3}), {x: 108, y: 400})) + frame(x, y, w, h, q) + over();
}}, {shot: true, stands: 4.2});
