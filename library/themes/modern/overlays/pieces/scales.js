import {cut, dark, fall, field, grey, io, land, light, main, object, place, poly, span, under, words} from '../../objects.js';

// A weight lands on each pan and the scale tips to the right one: price against value, two choices. Props: left, right (one word each). times: when each weight lands.
export const meta = {duration: 3, live: true};
export const defaults = {left: 'PRICE', right: 'VALUE'};

export const mount = object('field', [0.55, 1.15], (t, props) => {
  const b1 = span(t, 0.55, 0.25),
    b2 = span(t, 1.15, 0.25),
    r = -9 * io(span(t, 0.78, 0.35)) + 22 * land(span(t, 1.38, 0.55)),
    tilt = (r * Math.PI) / 180,
    A = 300;
  const pan = (k, s) => {
    const x = k * A * Math.cos(tilt),
      y = k * A * Math.sin(tilt);
    return place(
      x,
      y,
      0,
      1,
      `<path d="M0 0L-92 150M0 0L92 150" stroke="${light}" stroke-width="7"/>` +
        poly(
          [
            [-122, 148],
            [122, 148],
            [86, 184],
            [-86, 184],
          ],
          light,
        ) +
        s,
    );
  };
  const box = (q, w, h, f, s) =>
    q > 0
      ? place(
          0,
          148 - (1 - fall(q)) * 420,
          0,
          1,
          cut(
            c =>
              poly(
                [
                  [-w / 2, -h],
                  [w / 2, -h],
                  [w / 2, 0],
                  [-w / 2, 0],
                ],
                c,
              ),
            f,
            w,
            0.2,
            w * 0.12,
          ) + s,
        )
      : '';
  const s =
    poly(
      [
        [-16, 0],
        [16, 0],
        [16, 290],
        [-16, 290],
      ],
      light,
    ) +
    poly(
      [
        [-120, 290],
        [120, 290],
        [150, 326],
        [-150, 326],
      ],
      light,
    ) +
    pan(-1, box(b1, 150, 88, grey, words(props.left, 0, -22, 60, 130, light, 'middle'))) +
    pan(1, box(b2, 190, 140, main, words(props.right, 0, -44, 82, 168, dark, 'middle'))) +
    `<g transform="rotate(${r})"><rect x="${-A - 14}" y="-13" width="${2 * A + 28}" height="26" fill="${main}"/></g><circle r="28" fill="${light}"/><circle r="11" fill="${dark}"/>`;
  return field(t, under(place(540, 1240 + (1 - land(span(t, 0.12, 0.5))) * 600, 0, 1, s)));
});
