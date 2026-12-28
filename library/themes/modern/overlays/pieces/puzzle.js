import {circle, clamp, cut, dark, field, io, light, main, object, place, rect, rise, soft, span} from '../../objects.js';

// The last piece drops into place: "this is what was missing", "and it all fits". times[0]: the piece moves in.
export const meta = {duration: 3, live: true};
export const defaults = {};

export const mount = object('field', [0.75], (t, props) => {
  const a = 172,
    q = io(span(t, 0.75, 0.6)),
    dx = (1 - q) * 230,
    dy = (1 - q) * -20,
    ro = (1 - q) * 24,
    pop = q >= 1 ? 1 + 0.05 * Math.sin(clamp((t - 1.35) / 0.25) * Math.PI) : 1;
  const sq = (x, y, f) => rect(x, y, a - 3, a - 3, f);
  const s =
    sq(-a, -a, light) +
    sq(-a, 0, soft) +
    sq(0, 0, light) +
    circle(-a / 2, 2, 30, light) +
    circle(2, a / 2, 30, soft) +
    place(a / 2 + dx, -a / 2 + dy, ro, 1, cut(c => rect(-a / 2, -a / 2, a - 3, a - 3, c) + circle(0, a / 2 + 2, 30, c), main, a * 1.4, 0.16, 16) + (q < 1 ? circle(-a / 2 + 2, 0, 31, dark) : '')) +
    circle(2, -a / 2, 30, light);
  return field(t, place(450, 1365 + rise(t), -4, pop, s));
});
