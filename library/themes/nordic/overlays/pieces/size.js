// A measuring line opens from the middle and its figure grows with it. For sizes, distances, room.
// Props: value (a number), unit, name (what is measured). times: when the figure is said.
import {HAIR, WHITE, piece} from '../../draw.js';

export const meta = {duration: 4.2, live: true, says: true};
export const defaults = {value: 46, unit: 'cm', name: 'size M'};

export const mount = piece(defaults, {
  draw({shade, R, up, ups, ease, mix}, {value, unit, name}, t) {
    const q = ease(t, .2, .8), a = 180 - 156 * q, b = 180 + 156 * q, now = mix(value * .25, value, q);
    return shade(392, .5) + R(a, 424, b - a, HAIR, WHITE) + R(a, 415, HAIR, 19, WHITE) + R(b - HAIR, 415, HAIR, 19, WHITE) + up(180, 474, `${Number.isInteger(value) ? Math.round(now) : now.toFixed(1)} ${unit}`, 44, WHITE, t, .35, {a: 'middle'}) + ups(180, 408, name, WHITE, t, .8, 'middle');
  },
  beats: [.35],
}, {over: true});
