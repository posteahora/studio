import {circle, cut, dark, fall, field, light, main, object, place, poly, rect, rise, span} from '../../objects.js';

// An arrow hits the middle of a target: your audience, one goal, advertising. times[0]: the arrow flies.
export const meta = {duration: 3, live: true};
export const defaults = {};

export const mount = object('field', [0.75], (t, props) => {
  const q = fall(span(t, 0.75, 0.3)),
    h = t > 1.05 ? Math.sin((t - 1.05) * 38) * Math.exp(-(t - 1.05) * 7) : 0;
  const r = 195;
  return field(
    t,
    place(460, 1365 + rise(t), h * 2.5, 1, cut(c => circle(0, 0, r, c), light, 420, 0.08) + circle(0, 0, r * 0.72, dark) + circle(0, 0, r * 0.47, light) + circle(0, 0, r * 0.23, main)) +
      (t > 0.75
        ? place(
            460 + (1 - q) * 760,
            1365 - (1 - q) * 430,
            -29.5 + h * 7,
            1,
            rect(0, -9, 330, 18, main) +
              poly(
                [
                  [-4, 0],
                  [52, -24],
                  [52, 24],
                ],
                main,
              ) +
              poly(
                [
                  [270, -9],
                  [318, -52],
                  [392, -52],
                  [344, -9],
                ],
                light,
              ) +
              poly(
                [
                  [270, 9],
                  [318, 52],
                  [392, 52],
                  [344, 9],
                ],
                light,
              ),
          )
        : ''),
  );
});
