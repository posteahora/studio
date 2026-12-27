// The room behind the speaker changes as a line passes: home, office, another city. Props: images (three of the user's own places), title, names
// (a word for each place). times: when each place is said.
import {HAIR, LARGE, WHITE, piece} from '../../draw.js';

export const meta = {duration: 4.4, live: true, opens: true, person: true, says: true};
export const defaults = {images: [], title: 'I work from', names: ['home', 'the office', 'another city']};

export const mount = piece(defaults, {
  draw({live, person, clip, ph, R, shade, swap, ups, fade, bye, ease, clamp}, {title, names}, t, {left}) {
    const at = [.7, 1.75, 2.8], places = names.map((s, i) => ({s, i})).filter(r => r.s);
    return live() + fade(clamp((left - .05) / .4), places.map(({i}) => { const q = ease(t, at[i], .7), x = 360 * q; return clip(0, 0, x, 640, ph(i, 0, 0, 360, 640, 1.12 - .02 * Math.max(0, t - at[i]))) + (q > 0 && q < 1 ? R(x - HAIR, 0, HAIR, 640, WHITE) : ''); }).join('')) + person() + fade(bye(left), shade() + ups(24, 424, title, WHITE, t, .5) + swap(24, 474, places.map(r => r.s), [.9, 1.95, 3], LARGE, WHITE, t));
  },
  beats: [.7, 1.75, 2.8],
}, {shot: true, stands: 4.4});
