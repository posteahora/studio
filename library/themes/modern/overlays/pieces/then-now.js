import {bar, clip, dark, group, io, land, light, line, list, main, object, photo, place, plates, poly, rect, span, widthOf, words} from '../../objects.js';

// A slanted edge crosses from the old picture to the new one: repairs, care, design. Props: images (two, before and after), before, after (the labels). times[0]: the edge sets off.
export const meta = {duration: 3, live: true};
export const defaults = {images: [], before: 'BEFORE', after: 'AFTER'};

export const mount = object('chest', [0.7], (t, props) => {
  const w = 760,
    h = 370,
    x = io(span(t, 0.7, 1.1)) * (w + 90),
    two = list(props.images, 2).length == 2,
    lab = (X, s, f, c) => (s ? bar(X, h - 78, widthOf(s, 70, 300) + 50, 80, f) + words(s, X + 42, h - 16, 70, 300, c) : '');
  const b = two ? photo(0, w, h) : group(group(photo(1), `style="filter:grayscale(1) brightness(.62) contrast(.9)"`) + line('M20 60l70 60-30 50 60 70M640 40l-40 70 50 40', '#2c2c2c', 8), `transform="scale(1 .93)"`);
  return plates(
    t,
    place(
      130 + (1 - land(span(t, 0.05, 0.45))) * -1000,
      1215,
      0,
      1,
      poly(
        [
          [18, 18],
          [w + 18, 18],
          [w + 18, h + 18],
          [18, h + 18],
        ],
        main,
      ) +
        clip(
          rect(0, 0, w, h, '#000'),
          b +
            lab(16, props.before, dark, light) +
            clip(
              poly(
                [
                  [0, 0],
                  [x, 0],
                  [x - 90, h],
                  [-90, h],
                ],
                '#000',
              ),
              (two ? photo(1, w, h) : group(photo(1), `transform="scale(1 .93)"`)) + lab(16, props.after, main, dark),
            ) +
            (x > 0
              ? poly(
                  [
                    [x - 6, 0],
                    [x + 8, 0],
                    [x - 82, h],
                    [x - 96, h],
                  ],
                  light,
                )
              : ''),
        ),
    ),
  );
});
