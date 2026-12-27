// The same beginning, another end: a window slides over the phrase and in it the phrase says what is meant. For "you don't sell X, you
// sell Y". A full screen. Props: first (one or two words), was, now (one or two words each), images (one). times: when `was` and `now` are said.
import {LARGE, piece} from '../../draw.js';

export const meta = {duration: 4.2, live: true, opens: true, says: true};
export const defaults = {first: 'You sell', was: 'coffee', now: 'a pause', images: []};

export const mount = piece(defaults, {
  draw({paper, T, K, W, clip, ph, come, ease, mix}, {first, was, now}, t) {
    const x = mix(360, 104, ease(t, 1.05, 1.1)), up = a => 72 * (1 - come(t, a, .6)), row = c => clip(0, 264, 360, 62, T(24, 310 + up(.2), first, LARGE, c, {fit: 312}));
    return paper() + row(K) + clip(0, 326, x, 64, T(104, 366 + up(.4), was, LARGE, K, {fit: 236})) + clip(x, 84, 360 - x, 392, ph(0, 104, 84, 256, 392, 1, .4) + row(W) + clip(0, 326, 360, 64, T(104, 366 + up(1.95), now, LARGE, W, {fit: 236})));
  },
  beats: [.4, 1.95],
});
