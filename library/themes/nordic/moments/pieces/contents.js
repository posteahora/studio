// The speaker's window goes down a list of three with them, and the point it stands at is dark. For the plan of a video, three tips.
// Props: items (three, one or two words). times: when each is said.
import {HAIR, piece} from '../../draw.js';

export const meta = {duration: 4.4, live: true, opens: true, says: true};
export const defaults = {items: ['The light', 'The table', 'The colour']};

export const mount = piece(defaults, {
  draw({paper, me, frame, R, T, S, K, fade, bye, stay, ease, mix, clamp}, {items}, t, {left}) {
    const q = stay(t, .1, .7, left), at = ease(t, 1.5, .55) + ease(t, 2.8, .55);
    return paper() + fade(bye(left), items.map((s, i) => { const on = 1 - clamp(Math.abs(at - i)), y = 90 + i * 132; return R(24, y, 160, HAIR, K, .25 + .75 * on) + T(23, y + 62, String(i + 1), mix(40, 56, on), K, {w: 200, o: .45 + .55 * on}) + S(25, y + 98, s, K, 'start', .55 + .45 * on, {fit: 160}); }).join('')) + me(...frame([0, 0, 360, 640], [196, 90 + at * 132, 140, 140], q), q);
  },
  beats: [.6, 1.7, 3],
}, {shot: true, stands: 4.4});
