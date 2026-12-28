// A client's words on a white card with their picture. Props: rows (two, up to 14 letters each), name, images (their photo). times: when they are said.
import {piece} from '../../draw.js';

export const meta = {duration: 4.2, live: true, says: true};
export const defaults = {rows: ['I came back', 'the next day.'], name: 'Dani', images: []};

export const mount = piece(defaults, {
  draw: ({card, ph, clip, T, small, K, come, ease, part}, {rows, name}, t) => card(24, 394, 260, 98, ease(t, .1, .6), ph(0, 24, 394, 80, 98) + clip(104, 394, 180, 98, rows.map((s, i) => T(118, 424 + i * 30 + 40 * (1 - come(t, .5 + i * .2, .5)), s, 29, K, {fit: 156})).join('') + small(270, 480, name, K, 'end', .75 * part(t, 1, .3)))),
  beats: [.5],
}, {over: true});
