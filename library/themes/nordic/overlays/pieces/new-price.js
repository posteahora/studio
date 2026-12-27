// A label whose price leafs over to the new one, and a dark tab with the condition. Props: before, after, note (two words: "until Sunday").
// times: when the new price is said.
import {piece} from '../../draw.js';

export const meta = {duration: 4.2, live: true, says: true};
export const defaults = {before: '45 €', after: '29 €', note: 'until today'};

export const mount = piece(defaults, {
  draw({card, R, T, S, K, M, on, wide, fitted, ease}, {before, after, note}, t) {
    const turn = ease(t, 1.3, .6), z = Math.min(fitted(before, 46, 170), fitted(after, 46, 170)), one = wide(before, z), two = wide(after, z), w = 28 + one + (two - one) * turn, tab = Math.min(310 - 28 - two, wide(note, 20, {w: 400, ls: -.01}) + 28);
    return card(24, 408, w, 66, ease(t, .1, .5), T(38, 457 - turn * 56, before, z, K, {fit: 0}) + T(38, 513 - turn * 56, after, z, K, {fit: 0}) + (turn < .05 ? R(36, 440, (one + 4) * ease(t, .8, .35), 2, K) : ''))
      + (note && t > 1.5 ? card(24 + w, 440, tab * ease(t, 1.6, .4), 34, 1, S(24 + w + 14, 463, note, on(M), 'start', 1, {fit: tab - 24}), M) : '');
  },
  beats: [1.3],
}, {over: true});
