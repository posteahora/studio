// A price whose digits roll into place on the line. Stands over the speaker. Props: say (what costs that), value (up to four digits),
// unit (€, $, "/month"). times: when the price is said.
import {WHITE, piece} from '../../draw.js';

export const meta = {duration: 4.2, live: true, says: true};
export const defaults = {say: 'The whole plan', value: '35', unit: '€'};

export const mount = piece(defaults, {
  draw({shade, line, ups, clip, G, T, wide, fitted, come, ease, range}, {say, value, unit}, t) {
    const digits = [...value].slice(0, 7), o = {ls: -.03}, z = Math.min(fitted(value, 86, 220, o), 86), up = come(t, .55, .6); let at = 22;
    const roll = digits.map((c, i) => {
      const w = wide(c, z, o), x = at + w / 2, q = ease(t, .7 + i * .12, 1.3); at += w; if (!/\d/.test(c)) return T(x, 468, c, z, WHITE, {a: 'middle', ls: 0, fit: 0});
      const from = [9, 0, 4, 7][i % 4], steps = (Number(c) - from + 10) % 10 + (i % 2 ? 10 : 0);      // every digit has its own way to go
      return range(steps + 1).map(j => Math.abs(j - steps * q) > 1 ? '' : T(x, 468 + (j - steps * q) * z * 1.05, String((from + j) % 10), z, WHITE, {a: 'middle', ls: 0, fit: 0})).join('');
    }).join('');
    return shade() + ups(24, 384, say, WHITE, t, .35) + line(394, ease(t, .1, .7), WHITE) + clip(0, 397, 360, 86, G({y: -88 * (1 - up)}, roll) + T(at + 10, 468 - 88 * (1 - come(t, 1.7, .5)), unit, 50, WHITE));
  },
  beats: [1.7],
}, {over: true});
