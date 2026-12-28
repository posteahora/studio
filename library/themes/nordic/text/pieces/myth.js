// The line strikes an old thought out, goes down and carries the new one. For a myth and the truth, a mistake and what to do instead.
// A full screen. Props: wrong, right (two or three words each). times: when each is said.
import {HAIR, LARGE, piece} from '../../draw.js';

export const meta = {duration: 4.2, live: true, opens: true, says: true};
export const defaults = {wrong: 'More metres', right: 'More light'};

export const mount = piece(defaults, {
  draw({paper, clip, T, R, K, wide, fitted, come, ease, part, mix}, {wrong, right}, t) {
    const down = ease(t, 1.75, .65), z = fitted(wrong, LARGE, 260);
    return paper() + T(24, 268, wrong, z, K, {o: come(t, .25, .5) * (1 - .55 * part(t, 1.3, .4)), fit: 0}) + R(24, mix(268 - z * .28, 300, down), mix(wide(wrong, z) * ease(t, 1.1, .55), 336, down), HAIR, K)
      + clip(0, 302, 360, 76, T(24, 352 - 76 * (1 - come(t, 2.1, .6)), right, LARGE, K, {fit: 260}));
  },
  beats: [.25, 2.1],
});
