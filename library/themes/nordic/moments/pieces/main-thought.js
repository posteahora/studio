// The frame lifts like a blind and the main thought stands under it, large. Once in a video. Props: first (a short sentence before the
// thought), main (the thought, one to three words). times: when it lifts, on the first of these words.
import {LARGE, piece} from '../../draw.js';

export const meta = {duration: 4.2, live: true, opens: true, says: true};
export const defaults = {first: 'It is not the size.', main: 'It is the light.'};

export const mount = piece(defaults, {
  draw({paper, me, S, T, K, ease, mix}, {first, main}, t) {
    const x = 104 * ease(t, .2, .8), high = mix(640, 372, ease(t, .5, 1.2));
    return paper() + S(24, 412, first, K) + T(24, 464, main, LARGE, K) + me(x, 0, 360 - x, high);
  },
  beats: [.8],
}, {shot: true});
