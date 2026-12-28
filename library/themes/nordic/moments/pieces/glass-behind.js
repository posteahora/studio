// Everything behind the person turns to frosted glass, a very large figure hangs on it and two pictures stand at the shoulders.
// Props: big (a price or one short word), images (two of the user's own). times: when `big` is said.
import {piece} from '../../draw.js';

export const meta = {duration: 4.4, live: true, opens: true, person: true, says: true};
export const defaults = {big: '29 €', images: []};

export const mount = piece(defaults, {
  draw({live, frost, fade, person, rise, clip, T, K, fitted, headTop, come, ease, clamp}, {big}, t, {left}) {
    const on = ease(t, .35, .75) * clamp((left - .05) / .6), z = fitted(big, 132, 236), y = clamp(headTop + 34, 122, 190);
    return live() + fade(on, frost(0, 0, 360, 640, {veil: .3})) + fade(clamp((left - .55) / .25), clip(0, 0, 360, y + 20, T(180, y + 140 * (1 - come(t, 1, .7)), big, z, K, {a: 'middle', fit: 0})) + rise(0, 8, 224, 84, 104, t, 1.35) + rise(1, 268, 260, 84, 104, t, 1.6)) + person();
  },
  beats: [1],
}, {shot: true, stands: 4.4});
