// A long arrow that keeps pointing on: where to go next. For the link in the profile, the next video, the door.
// Props: go (two or three words), where (where it is). times: when it is said.
import {HAIR, WHITE, piece} from '../../draw.js';

export const meta = {duration: 4.2, live: true, says: true};
export const defaults = {go: 'Book a table', where: 'link in the profile'};

export const mount = piece(defaults, {
  draw({shade, R, D, up, ups, ease, mix}, {go, where}, t, {t: now}) {
    const q = ease(t, .7, .9), x = mix(24, 276, q) + (t > 1.6 ? 2.5 * Math.sin((now - 1.6) * 5) : 0);
    return shade() + up(24, 446, go, 44, WHITE, t, .15) + R(24, 466, x - 24, HAIR, WHITE) + (q > .05 ? D(`M${x - 10} 457L${x} 466.8L${x - 10} 476.6`) : '') + ups(24, 490, where, WHITE, t, 1.1);
  },
  beats: [.15, 1.1],
}, {over: true});
