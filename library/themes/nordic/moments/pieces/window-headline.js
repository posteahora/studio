// The opening line across the edge of a window: the speaker's frame closes to a window on the paper and the first words cross it, dark
// on the paper and white on the picture. Props: lines (three: two or three words that cross, then one or two short words). times: when each is said.
import {LARGE, piece} from '../../draw.js';

export const meta = {duration: 4.2, live: true, opens: true, says: true};
export const defaults = {lines: ['Fewer things,', 'more', 'space']};

export const mount = piece(defaults, {
  draw({paper, me, T, K, cross, clip, come, ease, mix}, {lines}, t) {
    const q = ease(t, .15, .9), box = [104 * q, 84 * q, mix(360, 232, q), mix(640, 300, q)], in_ = come(t, .85, .9);
    return paper() + cross(...box, me(...box, q), c => T(mix(-310, 24, in_), 136, lines[0], 50, c, {fit: 306})) + clip(0, 390, 360, 60, T(104, 440 + 60 * (1 - come(t, 1.7, .6)), lines[1], LARGE, K, {fit: 236})) + clip(0, 450, 360, 58, T(104, 492 + 58 * (1 - come(t, 1.95, .6)), lines[2], LARGE, K, {fit: 236}));
  },
  beats: [.85, 1.7, 1.95],
}, {shot: true});
