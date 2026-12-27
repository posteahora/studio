// The speaker keeps the upper half and shows the work in the lower one, where a line wipes to the next picture. Props: images (two of the user's own),
// words (a short phrase for each). times: when each phrase is said.
import {HAIR, WHITE, piece} from '../../draw.js';

export const meta = {duration: 4.4, live: true, opens: true, says: true};
export const defaults = {images: [], words: ['first I look', 'then I draw']};

export const mount = piece(defaults, {
  draw({me, clip, ph, R, shade, swap, stay, bye, fade, ease, mix}, {words}, t, {t: now, left}) {
    const q = stay(t, .2, .8, left), y = mix(640, 322, q), x = 360 * ease(t, 2.1, .7);
    return me(0, 0, 360, y, q) + clip(0, y, 360, 320, ph(0, 0, y, 360, 318, 1.15 - .02 * now) + clip(0, y, x, 320, ph(1, 0, y, 360, 318, 1.2 - .02 * now)) + (x > 0 && x < 360 ? R(x - .8, y, HAIR, 320, WHITE) : '')) + R(0, y - .8, 360, HAIR, WHITE) + fade(bye(left), clip(0, y + 2, 360, 318, shade(400) + swap(24, 484, words, [.9, 2.3], 36, WHITE, t)));
  },
  beats: [.9, 2.3],
}, {shot: true, stands: 4.4});
