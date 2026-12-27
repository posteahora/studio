// Frosted glass slides in from the right, the person makes room, and three pictures rise on it. Props: images (three of the user's own).
// times: when each is said.
import {piece} from '../../draw.js';

export const meta = {duration: 4.4, live: true, opens: true, says: true};
export const defaults = {images: []};

export const mount = piece(defaults, {
  draw({live, frost, fade, rise, glide, ease, clamp}, _, t, {left}) {
    const q = Math.min(ease(t, .35, .75), glide(clamp((left - .05) / .6))), dx = -88 * q;
    return live(dx) + frost(360 - 180 * q, 0, 180 * q + 1, 640, {dx, edges: 'l'}) + fade(clamp((left - .55) / .25), [0, 1, 2].map(i => rise(i, 208, 104 + i * 130, 124, 116, t, 1 + i * .28)).join(''));
  },
  beats: [1, 1.28, 1.56],
}, {shot: true, stands: 4.4});
