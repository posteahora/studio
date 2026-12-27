// A short price list on a white sheet that gets one row longer with each thing that is said. Props: items (two or three names), prices (one for
// each). times: when each is said.
import {piece} from '../../draw.js';

export const meta = {duration: 4.2, live: true, says: true};
export const defaults = {items: ['Coffee', 'Croissant', 'Both'], prices: ['1.60', '2.80', '3.90']};

export const mount = piece(defaults, {
  draw({shadow, clip, R, T, K, N, ease, part}, {items, prices}, t) {
    const list = items.filter(Boolean), y = 484 - list.length * 34 - 10, high = list.reduce((sum, _, i) => sum + 34 * ease(t, .15 + i * .7, .45), 10 * ease(t, .1, .3));
    return shadow(24, y, 312, high) + clip(24, y, 312, high, R(24, y, 312, 130, N) + list.map((s, i) => { const o = i < list.length - 1 ? 1 - .45 * part(t, .15 + (list.length - 1) * .7, .3) : 1, base = y + 28 + i * 34; return T(40, base, s, 24, K, {o, fit: 190}) + T(320, base, prices[i], 24, K, {a: 'end', o, fit: 84}) + (i < list.length - 1 ? R(40, base + 11, 280, 1, K, .18) : ''); }).join(''));
  },
  beats: [.15, .85, 1.55],
}, {over: true});
