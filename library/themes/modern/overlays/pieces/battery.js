import {dark, field, light, main, object, place, poly, rect, rise} from '../../objects.js';

// An almost empty battery fills up: tiredness, sleep, burnout, vitamins. times[0]: it starts to fill.
export const meta = {duration: 3, live: true};
export const defaults = {};

export const mount = object('field', [0.75], (t, props) => {
  const n = t < 0.75 ? 1 : 1 + Math.min(3, Math.floor((t - 0.75) / 0.25) + 1),
    bl = t < 0.75 && Math.floor(t * 7) % 2;
  return field(
    t,
    place(
      480,
      1365 + rise(t),
      -4,
      1,
      `<rect x="-290" y="-140" width="560" height="280" fill="${light}"/>` +
        rect(270, -56, 42, 112, light) +
        rect(-262, -112, 504, 224, dark) +
        [0, 1, 2, 3]
          .map(i =>
            i < n && !(i == 0 && bl)
              ? (k =>
                  poly(
                    [
                      [-240 + i * 121 + 16, -90],
                      [-240 + i * 121 + 115, -90],
                      [-240 + i * 121 + 99, 90],
                      [-240 + i * 121, 90],
                    ],
                    main,
                    `opacity="${k}"`,
                  ))(1)
              : '',
          )
          .join(''),
    ),
  );
});
