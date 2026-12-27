// The speaker as a measure: their window and the thing's stand on one line, true to the heights. For furniture, machines, houses, ceilings.
// Props: images (the thing, upright), person, thing (heights as they are said: "1.70 m", "5.80 m"). times: when the thing's height is said.
import {amountOf, countUp} from '../../charts.js';
import {HAIR, piece} from '../../draw.js';

export const meta = {duration: 4.4, live: true, opens: true, says: true};
export const defaults = {images: [], person: '1.70 m', thing: '5.80 m'};

export const mount = piece(defaults, {
  draw({paper, me, frame, clip, ph, R, S, T, K, fade, bye, stay, ease, part}, {person, thing}, t, {left}) {
    const [a, b] = [person, thing].map(v => Math.max(1e-9, amountOf(v))), unit = Math.min(372 / b, 230 / a), high = Math.max(24, a * unit), w = Math.min(130, high * .8), foot = 474, q = stay(t, .2, .9, left), u = ease(t, 1, 1.2), H = b * unit * u, y = foot - high;
    const ruler = (x, top, o) => R(x, top, HAIR, foot - top, K, o) + R(x - 5, top, 12, HAIR, K, o) + R(x - 5, foot - HAIR, 12, HAIR, K, o);
    return paper() + fade(bye(left), clip(178, foot - H, 146, H, ph(0, 178, foot - b * unit, 146, b * unit, 1.05)) + R(24, foot, 312 * q, HAIR, K) + ruler(26, y, part(t, 1, .3)) + ruler(334, foot - H, H > 20 ? 1 : 0) + S(38, y - 12, person, K, 'start', part(t, 1, .3), {fit: 120}) + (u > .05 ? T(166, Math.min(foot - H + 32, H > high + 60 ? 640 : y - 44), countUp(thing, u), 40, K, {a: 'end', fit: 140}) : '')) + me(...frame([0, 0, 360, 640], [38, y, w, high], q), q);
  },
  beats: [1],
}, {shot: true, stands: 4.4});
