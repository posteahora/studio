// Frosted glass over the whole frame and one thing on it: a picture, its name, a line about it. Then the glass clears.
// Props: images (one of the user's own), name, note. times: when the thing is said.
import {piece} from '../../draw.js';

export const meta = {duration: 4.4, live: true, opens: true, says: true};
export const defaults = {images: [], name: 'Just baked', note: 'every morning at eight'};

export const mount = piece(defaults, {
  draw({live, frost, fade, rise, up, ups, K, ease, clamp}, {name, note}, t, {left}) {
    const on = ease(t, .35, .75) * clamp((left - .05) / .6);
    return live() + fade(on, frost(0, 0, 360, 640, {veil: .34})) + fade(clamp((left - .55) / .25), rise(0, 60, 120, 240, 236, t, .9) + up(60, 414, name, 42, K, t, 1.35, {fit: 240}) + ups(60, 444, note, K, t, 1.55, 'start', {fit: 240}));
  },
  beats: [.9],
}, {shot: true, stands: 4.4});
