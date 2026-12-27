import {bye, clip, dark, fall, list, main, num, object, photo, place, poly, snap, span} from '../../objects.js';

// A slanted ribbon of your photos runs behind the back: a portfolio, properties, products. Props: images (three to nine).
export const meta = {duration: 3, live: true, wraps: true};
export const defaults = {images: []};

export const mount = object('around', [], (t, props) => {
  const a = snap(span(t, 0.05, 0.45)),
    b = fall(bye(0, 0.32));
  const life = num(props.life, 0.5, 20, 3),
    n = Math.max(3, list(props.images, 9).length);
  let s =
    poly(
      [
        [-60, 420],
        [1140, 264],
        [1140, 804],
        [-60, 960],
      ],
      dark,
    ) +
    poly(
      [
        [-60, 404],
        [1140, 248],
        [1140, 268],
        [-60, 424],
      ],
      main,
    ) +
    poly(
      [
        [-60, 956],
        [1140, 800],
        [1140, 820],
        [-60, 976],
      ],
      main,
    );
  for (let i = 0; i < 3 + Math.ceil((life * 330 + 900) / 410); i++) {
    const x = i * 410 - 150 - t * 330,
      y = 478 - 0.13 * x;
    s += clip(
      poly(
        [
          [x, y],
          [x + 380, y - 49],
          [x + 380, y + 351],
          [x, y + 400],
        ],
        '#000',
      ),
      place(x - 190, y - 49, 0, 1.13, photo(i % n)),
    );
  }
  return [
    clip(
      poly(
        [
          [-300 + b * 1700, 200],
          [-300 + a * 1700, 200],
          [-560 + a * 1700, 1100],
          [-560 + b * 1700, 1100],
        ],
        '#000',
      ),
      s,
    ),
    '',
  ];
});
