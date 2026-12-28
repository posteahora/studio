import {circle, clip, dark, fall, field, group, io, light, line, main, object, place, poly, rect, rise, soft, span, under} from '../../objects.js';

// A route is drawn on a map and a pin drops: an address, an area, delivery. times: the route, the pin.
export const meta = {duration: 3, live: true};
export const defaults = {};

export const mount = object('field', [0.6, 1.4], (t, props) => {
  const q = io(span(t, 0.6, 0.8)),
    p = span(t, 1.4, 0.25);
  const inside =
    rect(0, 0, 680, 400, light) +
    poly(
      [
        [0, 250],
        [680, 150],
        [680, 196],
        [0, 296],
      ],
      soft,
    ) +
    poly(
      [
        [180, 0],
        [226, 0],
        [306, 400],
        [260, 400],
      ],
      soft,
    ) +
    poly(
      [
        [470, 0],
        [506, 0],
        [560, 400],
        [524, 400],
      ],
      soft,
    ) +
    poly(
      [
        [320, 30],
        [450, 16],
        [462, 130],
        [330, 150],
      ],
      '#DDE3D3',
    ) +
    poly(
      [
        [30, 40],
        [150, 30],
        [166, 190],
        [40, 214],
      ],
      '#E9E5DC',
    ) +
    poly(
      [
        [330, 270],
        [500, 246],
        [516, 372],
        [348, 380],
      ],
      '#E9E5DC',
    ) +
    circle(70, 262, 20, dark) +
    line('M70 262L246 236L276 372L300 384L536 350L508 190', main, 18, `stroke-linejoin="round" pathLength="100" stroke-dasharray="100" stroke-dashoffset="${100 - 100 * q}"`);
  return field(
    t,
    under(
      place(
        150,
        1165 + rise(t),
        -3,
        1,
        poly(
          [
            [14, 16],
            [694, 16],
            [694, 416],
            [14, 416],
          ],
          main,
        ) +
          clip(rect(0, 0, 680, 400, '#000'), inside) +
          (p > 0
            ? place(
                500,
                190,
                0,
                1,
                `<ellipse rx="${34 * fall(p)}" ry="${11 * fall(p)}" fill="#000" opacity=".25"/>` +
                  group(
                    `<path d="M0 0C-30 -52 -66 -78 -66 -124a66 66 0 0 1 132 0C66 -78 30 -52 0 0Z" fill="${main}" stroke="${dark}" stroke-width="8"/>` + circle(0, -124, 26, dark),
                    `transform="translate(0 ${-(1 - fall(p)) * 300})"`,
                  ),
              )
            : ''),
      ),
    ),
  );
});
