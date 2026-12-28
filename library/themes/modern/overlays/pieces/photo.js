import {bar, clip, dark, group, land, light, main, object, photo, place, plates, poly, snap, span, words} from '../../objects.js';

// Your photo in a leaning frame, with a label: the object, the product, the result. Props: images (one), label. times[0]: the label opens.
export const meta = {duration: 3, live: true};
export const defaults = {images: [], label: 'Before: $180,000'};

export const mount = object('chest', [0.8], (t, props) => {
  const w = 760,
    h = 400,
    z = 1 + 0.05 * Math.min(t, 6),
    pic = photo(0);
  const q = land(span(t, 0.08, 0.5));
  return plates(
    t,
    place(
      160 + (1 - q) * -1000,
      1205,
      0,
      1,
      poly(
        [
          [70, 20],
          [w + 70, 20],
          [w - 26 + 4, h + 20],
          [-26 + 4, h + 20],
        ],
        main,
        'transform="translate(18 0)"',
      ) +
        clip(
          poly(
            [
              [66, 0],
              [w + 66, 0],
              [w - 30, h],
              [-30, h],
            ],
            '#000',
          ),
          group(pic, `transform="translate(${-60} ${-10}) scale(${(1.16 * z).toFixed(4)})"`),
        ) +
        (t > 0.8 && props.label
          ? clip(
              poly(
                [
                  [-60, h - 80],
                  [-60 + 520 * snap(span(t, 0.8, 0.4)) + 20, h - 80],
                  [-60 + 520 * snap(span(t, 0.8, 0.4)), h + 30],
                  [-90, h + 30],
                ],
                '#000',
              ),
              bar(-60, h - 76, 380, 100, dark) + words(props.label, 142, h, 66, 330, light, 'middle'),
            )
          : ''),
    ),
  );
});
