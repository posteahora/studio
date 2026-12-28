// A picture stands in the phrase like a word, then opens to the whole frame. A full screen that ends on the picture.
// Props: first (one short word), next (one), last (one to three words), images (one of the user's own). times: when each is said.
import {LARGE, WHITE, piece} from '../../draw.js';

export const meta = {duration: 4.2, live: true, opens: true, says: true};
export const defaults = {first: 'A', next: 'coffee', last: 'without hurry', images: []};

export const mount = piece(defaults, {
  draw({paper, T, K, clip, ph, up, wide, fitted, come, ease, part, mix}, {first, next, last}, t) {
    const open = ease(t, .75, .8), zoom = ease(t, 2.5, .9), z = fitted(`${first} ${next}`, LARGE, 160), at = 24 + wide(first, z) + 14, o = 1 - part(t, 2.45, .35);
    return paper() + T(24, 290, first, z, K, {o: o * come(t, .15, .5), fit: 0}) + T(at + 110 * open, 290, next, z, K, {o: o * come(t, .3, .5), fit: 0}) + T(24, 346, last, LARGE, K, {o: o * come(t, 1.3, .5), fit: 260})
      + clip(mix(at, 0, zoom), mix(249, 0, zoom), mix(96 * open, 360, zoom), mix(42, 640, zoom), ph(0, mix(at, 0, zoom), mix(249, 0, zoom), mix(96, 360, zoom), mix(42, 640, zoom), 1, .34 * zoom)) + (zoom > .6 ? up(24, 446, last, LARGE, WHITE, t, 3.15, {fit: 260}) : '');
  },
  beats: [.15, .3, 1.3],
});
