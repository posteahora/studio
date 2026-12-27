// Frosted glass comes down from above, the person moves down under it, and three pictures rise on it. Props: images (three of the user's own),
// note (what they are). times: when they start to come.
import {piece} from '../../draw.js';

export const meta = {duration: 4.4, live: true, opens: true, says: true};
export const defaults = {images: [], note: 'three new rooms'};

export const mount = piece(defaults, {
  draw({live, frost, fade, rise, ups, K, headTop, glide, ease, clamp}, {note}, t, {left}) {
    const q = Math.min(ease(t, .35, .75), glide(clamp((left - .05) / .6))), dy = clamp(276 - headTop, 0, 230) * q;
    return live(0, dy) + frost(0, -1, 360, 262 * q + 1, {dy, edges: 'b'}) + fade(clamp((left - .55) / .25), [0, 1, 2].map(i => rise(i, 24 + i * 108, 96, 96, 120, t, 1 + i * .2)).join('') + ups(24, 246, note, K, t, 1.6));
  },
  beats: [1],
}, {shot: true, stands: 4.4});
