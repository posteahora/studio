import {circle, clamp, cut, dark, field, io, land, light, main, object, poly, rect, span, under} from '../../objects.js';

// A marker climbs the steps to a flag: levels, a path to a goal, growth. times[0]: it starts to climb.
export const meta = {duration: 3, live: true};
export const defaults = {};

export const mount = object('field', [0.75], (t, props) => {
  let s = '';
  const x0 = 170,
    w = 138;
  for (let i = 0; i < 5; i++) {
    const q = land(span(t, 0.2 + i * 0.07, 0.4)),
      h = 60 + i * 68;
    s += cut(
      c =>
        poly(
          [
            [x0 + i * w, 1580 - h * q],
            [x0 + (i + 1) * w - 8, 1580 - h * q],
            [x0 + (i + 1) * w - 8, 1600],
            [x0 + i * w, 1600],
          ],
          c,
        ),
      i == 4 ? main : light,
      0,
      0,
    );
  }
  const p = clamp((t - 0.75) / 0.27, 0, 4),
    i = Math.min(3, Math.floor(p)),
    f = p - i,
    x = x0 + (i + f) * w + 46,
    y = 1580 - 60 - (i + io(f)) * 68 - Math.sin(f * Math.PI) * 70;
  const k = land(span(t, 1.9, 0.35));
  return field(
    t,
    under(s) +
      (t > 0.5 ? circle(x, y - 34, 34 * clamp(span(t, 0.5, 0.2)), main, `stroke="${dark}" stroke-width="8"`) : '') +
      (k > 0
        ? rect(x0 + 4 * w + 104, 1248 - 150 * k, 10, 150 * k, light) +
          poly(
            [
              [x0 + 4 * w + 114, 1248 - 150 * k],
              [x0 + 4 * w + 214, 1248 - 122 * k],
              [x0 + 4 * w + 114, 1248 - 90 * k],
            ],
            main,
          )
        : ''),
  );
});
