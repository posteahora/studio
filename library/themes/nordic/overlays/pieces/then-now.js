// Before and after in one low window: the edge of the second picture travels over the first and stays in the middle.
// Props: images (two of the user's own: before, after), before, after (a word each). times: when "after" is said.
import {piece} from '../../draw.js';

export const meta = {duration: 4.2, live: true, says: true};
export const defaults = {images: [], before: 'Before', after: 'After'};

export const mount = piece(defaults, {
  draw({shadow, clip, ph, R, S, W, K, N, night, wide, ease, mix}, {before, after}, t) {
    const y = 380, high = 118 * ease(t, .1, .6), x = mix(284, mix(24, 154, ease(t, 2.6, .6)), ease(t, 1.1, 1.1)), w = s => wide(s, 20, {w: 400, ls: -.01}) + 22;
    return shadow(24, y, 260, high) + clip(24, y, 260, high, ph(0, 24, y, 260, 118) + R(24, y, w(before), 32, night) + S(35, y + 23, before, W)) + clip(x, y, 284 - x, high, ph(1, 24, y, 260, 118) + R(284 - w(after), y, w(after), 32, N) + S(273, y + 23, after, K, 'end')) + (x < 283 ? R(x - 1, y, 2, high, W) : '');
  },
  beats: [1.1],
}, {over: true});
