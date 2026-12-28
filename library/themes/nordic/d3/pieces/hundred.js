// A hundred little windows that show one picture, as many of them as the share is. Props: value (0 to 100), images (one of the user's own), notes (two
// short lines). times: when the number is said.
import {piece} from '../../draw.js';

export const meta = {duration: 4.2, opens: true, says: true};
export const defaults = {value: 72, images: [], notes: ['recommend us', 'to a friend']};

export const mount = piece(defaults, {
  draw({paper, boxes, ph, R, up, ups, K, cell, wide, range, ease, part, clamp}, {value, notes}, t) {
    const z = 31.2, v = clamp(value, 0, 100), q = ease(t, .5, 1.6), x = 24 + wide(`${Math.round(v)} %`, 56) + 12;
    return paper() + range(100).map(i => R(24 + i % 10 * z, 104 + Math.floor(i / 10) * z, z - 2, z - 2, cell, part(t, .1 + (i % 10 + Math.floor(i / 10)) * .02, .3))).join('') + boxes(range(Math.round(v * q)).map(i => [24 + i % 10 * z, 104 + (9 - Math.floor(i / 10)) * z, z - 2, z - 2]), ph(0, 24, 104, 312, 312)) + up(24, 482, `${Math.round(v * q)} %`, 56, K, t, .4) + ups(x, 458, notes[0], K, t, 1.5) + ups(x, 482, notes[1], K, t, 1.65);
  },
  beats: [.5],
});
