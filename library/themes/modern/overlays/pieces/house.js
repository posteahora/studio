import {cut, dark, fade, fall, field, grey, group, light, main, object, poly, rect, soft, span, under} from '../../objects.js';

// A house is put together from its parts and its windows light up: property, repairs, a mortgage. times[0]: the windows light up.
export const meta = {duration: 3, live: true};
export const defaults = {};

export const mount = object('field', [1.7], (t, props) => {
  const d = (a, s) => {
      const q = span(t, a, 0.3);
      return q > 0 ? group(s, `transform="translate(0 ${-(1 - fall(q)) * 520})"`) : '';
    },
    B = 1580;
  return field(
    t,
    under(
      d(0.2, rect(210, B - 34, 560, 34, grey)) +
        d(
          0.38,
          cut(c => rect(250, B - 214, 480, 180, c), light, 420, 0.09, 560),
        ) +
        d(
          0.95,
          cut(
            c =>
              poly(
                [
                  [200, B - 206],
                  [490, B - 392],
                  [780, B - 206],
                ],
                c,
              ),
            main,
            420,
            0.18,
            520,
          ),
        ) +
        d(0.72, rect(620, B - 372, 56, 120, soft)) +
        d(1.15, rect(300, B - 164, 100, 86, dark)) +
        d(1.25, rect(580, B - 164, 100, 86, dark)) +
        d(1.35, rect(440, B - 164, 96, 130, dark)) +
        (t > 1.7 ? fade(span(t, 1.7, 0.15), rect(306, B - 158, 88, 74, main) + rect(586, B - 158, 88, 74, main)) : ''),
    ),
  );
});
