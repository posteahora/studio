// The speaker and what they talk about change places: the large picture shrinks to the corner and the small one fills the frame, then back.
// Props: images (one of the user's own). times: when the thing is said, when the speaker comes back.
import {piece} from '../../draw.js';

export const meta = {duration: 4.4, live: true, opens: true, says: true};
export const defaults = {images: []};

export const mount = piece(defaults, {
  draw({paper, me, ph, clip, frame, shadow, ease, come, clamp}, _, t, {left}) {
    const q = ease(t, .3, .7) - ease(t, 2.6, .7), P = frame([0, 0, 360, 640], [236, 380, 100, 112], q), Q = frame([24, 380, 100, 112], [0, 0, 360, 640], q), [x, y, w, h] = Q, open = come(t, 0, .3) * clamp((left - .02) / .25);
    const person = shadow(...P, .35 * q) + me(...P, q), thing = shadow(x, y + h * (1 - open), w, h * open, .35 * (1 - q)) + clip(x, y + h * (1 - open), w, h * open, ph(0, x, y, w, h, 1.12)); return (q > 0 && q < 1 ? paper() : '') + (q > .5 ? thing + person : person + thing);
  },
  beats: [.5, 2.8],
}, {shot: true, stands: 4.4});
