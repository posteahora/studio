// Two players: the speaker keeps the upper half, their client or their work takes the lower one. For "I did, they got" and before a proof.
// Props: images (one), one, two (a name for each half). times: when the second half is named.
import {shared} from '../../parts.js';

export const meta = {duration: 4, live: true, opens: true, says: true};
export const defaults = {images: [], one: 'I plan', two: 'You cook'};

export const mount = shared(defaults, {beats: [.5, 1.5], draw(k, {one, two}, t, {left}) {
  const {me, photo, clip, R, N, Y, W, stay, bye, enter, said, fs, over, mix, S, look} = k, q = stay(t, .1, .5, left), h = mix(640, 372, q), line = look === 'mobile' ? W : Y;
  return R(0, 0, 360, 640, N) + clip(0, h, 360, 640 - h, photo(0, 0, 372, 360, 268, 1 + .05 * t / 4)) + me(0, 0, 360, h, q) + (q > .01 ? R(0, h - 6, 360, 12, N) + R(0, h - 3, 360, 6, line) : '') + bye(left, enter(t, .5, said(180, 304, one, fs(27)), {y: 328}) + enter(t, 1.5, said(180, 432, two, fs(27), {f: Y}), {y: 456})) + over();
}}, {shot: true, stands: 4});
