// Before and after as two pictures: the first gives way, small and in its corner, and the second opens large beside it. A full screen.
// Props: images (two of the user's own: before, after), before, after (a word each). times: when "after" is said.
import {LARGE, piece} from '../../draw.js';

export const meta = {duration: 4.2, live: true, opens: true, says: true};
export const defaults = {images: [], before: 'Before', after: 'After'};

export const mount = piece(defaults, {
  draw({paper, ph, S, T, K, quiet, clip, come, ease, part, mix}, {before, after}, t) {
    const q = ease(t, 1.1, 1), w = mix(0, 232, q);
    return paper() + ph(0, 24, mix(120, 84, q), mix(312, 132, q), mix(300, 100, q)) + ph(1, 336 - w, mix(420, 208, q), w, mix(0, 190, q))
      + S(mix(24, 168, q), mix(104, 99, q), before, q > .5 ? quiet : K, 'start', part(t, .1, .4) * Math.abs(q - .5) * 2) + clip(0, 398, 360, 72, T(104, 450 + 60 * (1 - come(t, 1.8, .6)), after, LARGE, K));
  },
  beats: [1.8],
});
