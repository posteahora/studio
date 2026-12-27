// Frosted glass slides in from the left, the person makes room, and a short list is written on it. Props: title (one word), items (two or
// three, one word each). times: when each item is said.
import {piece} from '../../draw.js';

export const meta = {duration: 4.4, live: true, opens: true, says: true};
export const defaults = {title: 'Today', items: ['Light', 'Table', 'Colour']};

export const mount = piece(defaults, {
  draw({live, frost, fade, up, ups, K, glide, ease, clamp}, {title, items}, t, {left}) {
    const q = Math.min(ease(t, .35, .75), glide(clamp((left - .05) / .6))), dx = 90 * q;
    return live(dx) + frost(-1, 0, 1 + 180 * q, 640, {dx, edges: 'r'}) + fade(clamp((left - .55) / .25), ups(24, 214, title, K, t, 1, 'start', {fit: 140}) + items.filter(Boolean).map((s, i) => up(24, 270 + i * 50, s, 44, K, t, 1.2 + i * .45, {fit: 144})).join(''));
  },
  beats: [1.2, 1.65, 2.1],
}, {shot: true, stands: 4.4});
