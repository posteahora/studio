// Two thin leaders from a point on the person or a thing to its name at the side. Props: names (two, one or two words), points (two
// [x, y] on a frame of 360 x 640: what each names; the first is named on the right, the second on the left). times: when each is said.
import {HAIR, WHITE, piece} from '../../draw.js';
import {number} from '/library/_shared/common/moments/pieces/_kit.js';

export const meta = {duration: 4.2, live: true, says: true};
export const defaults = {names: ['cotton', 'straight cut'], points: ['252 430', '104 440']};

const place = value => String(value).split(/[ ,;]+/).map(number);
export const mount = piece(defaults, {
  draw({O, D, R, ups, wide, night, come, ease, part, clamp}, {names, points}, t) {
    const one = (i, a) => {
      if (!names[i]) return ''; const [px = 180, py = 430] = place(points[i]), x = clamp(px, 24, 284), y = clamp(py, 300, 600), right = i === 0, edge = right ? 284 : 24, turn = clamp(x + (right ? 38 : -20), 24, 284), top = Math.min(y - 60, 396), w = Math.min(138, wide(names[i], 20, {w: 400, ls: -.01})) + 16;
      return O(x, y, 3.6 * come(t, a, .3), WHITE) + D(`M${x + 3.6 + 9 * come(t, a, .7)} ${y}a${3.6 + 9 * come(t, a, .7)} ${3.6 + 9 * come(t, a, .7)} 0 1 1 0 -.1`, 1, WHITE, 1, {o: 1 - part(t, a + .1, .6)}) + R(right ? edge - w + 8 : edge - 8, top - 26, w * ease(t, a + .3, .4), 28, night, .56)
        + D(`M${x} ${y}L${turn} ${top}H${edge}`, ease(t, a + .15, .5), WHITE, HAIR) + ups(edge, top - 8, names[i], WHITE, t, a + .45, right ? 'end' : 'start', {fit: 138});
    };
    return one(0, .2) + one(1, 1);
  },
  beats: [.2, 1],
}, {over: true});
