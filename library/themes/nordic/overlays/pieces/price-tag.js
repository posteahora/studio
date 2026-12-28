// A price tag swings down on a thread beside the head; the old price is struck out and turns into the new one.
// Props: before, after (as they are written: "45 €"), note (one word). times: when the new price is said.
import {HAIR, WHITE, piece} from '../../draw.js';

export const meta = {duration: 4.2, live: true, says: true};
export const defaults = {before: '45 €', after: '29 €', note: 'today'};

export const mount = piece(defaults, {
  draw({G, D, F, O, T, S, R, clip, night, come, ease}, {before, after, note}, t, {t: now}) {
    const turn = ease(t, 1.5, .6), tag = 'M304 104L342 132V214H266V132Z';
    return G({x: -242}, G({at: [304, -20], turn: 7 * Math.exp(-1.5 * now) * Math.sin(now * 5.2)}, G({y: -150 * (1 - come(t, .1, .7))}, D('M304 -20V112') + F(tag, night, .62) + D(tag) + D('M307.4 122A3.4 3.4 0 1 1 307.39 122')
      + clip(268, 140, 72, 44, T(304, 170 - 86 * turn, before, 27, WHITE, {a: 'middle', fit: 66}) + T(304, 256 - 86 * turn, after, 31, WHITE, {a: 'middle', fit: 66}) + (turn < .05 ? R(277, 161, 54 * ease(t, .95, .35), HAIR, WHITE) : ''))
      + clip(268, 184, 72, 28, S(304, 202 + 30 * (1 - turn), note, WHITE, 'middle', 1, {fit: 66})))));
  },
  beats: [1.5],
}, {over: true});
