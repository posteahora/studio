// Before and after in one frame: the line goes up the picture and what comes under it is the same place now. A full screen.
// Props: images (two of the user's own: before, after, taken from the same spot), before, after (a word each). times: when "after" is said.
import {HAIR, LARGE, WHITE, piece} from '../../draw.js';

export const meta = {duration: 4.2, live: true, opens: true, says: true};
export const defaults = {images: [], before: 'Before', after: 'After'};

export const mount = piece(defaults, {
  draw({ph, clip, S, T, R, come, ease, part, mix}, {before, after}, t) {
    const y = mix(646, 232, ease(t, 1, 1.1));
    return ph(0, 0, 0, 360, 640, 1, .42) + clip(0, y, 360, 640, ph(1, 0, 0, 360, 640, 1, .36)) + R(0, y, 360, HAIR, WHITE) + S(24, Math.min(220, y - 12), before, WHITE, 'start', part(t, .2, .4))
      + clip(0, y + 2, 360, 90, T(24, 288 - 64 * (1 - come(t, 1.95, .6)), after, LARGE, WHITE));
  },
  beats: [1.95],
});
