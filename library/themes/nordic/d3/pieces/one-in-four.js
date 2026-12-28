// A hundred strokes, one for each person, and those it is about stand out. Props: title, value (1 to 100), notes (two short lines).
// times: when the hundred are said, when the number is.
import {piece} from '../../draw.js';

export const meta = {duration: 4.2, opens: true, says: true};
export const defaults = {title: 'Out of 100 people', value: 25, notes: ['buy', 'on the same day']};

export const mount = piece(defaults, {
  draw({paper, titled, up, ups, R, K, M, grey, wide, range, ease, part, clamp}, {title, value, notes}, t) {
    const v = Math.round(clamp(value, 0, 100)), q = part(t, 1.5, .9), x = 24 + wide(v, 84) + 14;
    return paper() + titled(t, title) + range(100).map(i => { const c = i % 20, r = Math.floor(i / 20), h = 30 * ease(t, .3 + (c + r * 3) * .02, .4), on = i < v * q; return R(24 + c * 13.6, 190 + r * 42 - h, on ? 3 : HAIR_THIN, h, on ? M : grey); }).join('') + up(24, 470, v, 84, K, t, 1.6) + ups(x, 444, notes[0], K, t, 1.8) + ups(x, 468, notes[1], K, t, 1.9);
  },
  beats: [.3, 1.6],
});
const HAIR_THIN = 1.4;
