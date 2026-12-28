import {clip, cut, dark, field, group, land, light, list, main, object, photo, place, poly, rect, rise, shade, soft, span, under, words} from '../../objects.js';

// A box opens and the product rises out of it: unpacking, delivery, a set. Props: label (on the product), images (one, a photo of it, instead). times[0]: the box opens.
export const meta = {duration: 3, live: true};
export const defaults = {label: 'YOU', images: []};

export const mount = object('field', [0.65], (t, props) => {
  const o = land(span(t, 0.65, 0.4)),
    u = land(span(t, 0.95, 0.6)),
    B = 1590;
  const prod = clip(
    rect(0, 0, 1080, B - 20, '#000'),
    place(
      490,
      B - 60 - u * 250,
      0,
      1,
      list(props.images, 1).length
        ? clip(rect(-120, -160, 240, 310, '#000'), place(-120, -160, 0, 1, photo(0, 240, 310)))
        : rect(-30, -160, 60, 50, dark) +
            rect(-22, -150, 44, 44, soft) +
            `<rect x="-72" y="-112" width="144" height="250" rx="26" fill="${light}"/>` +
            rect(-72, -46, 144, 96, main) +
            words(props.label, 0, 24, 80, 130, dark, 'middle'),
    ),
  );
  return field(
    t,
    under(
      group(
        poly(
          [
            [250, B - 200],
            [730, B - 200],
            [700, B - 240],
            [280, B - 240],
          ],
          '#8a4306',
        ) +
          (u > 0 ? prod : '') +
          cut(c => rect(250, B - 200, 480, 200, c), main, 400, 0.17, 560) +
          rect(450, B - 200, 80, 200, light, 'opacity=".9"') +
          poly(
            [
              [250, B - 200],
              [490, B - 200],
              [490 - o * 330, B - 200 - o * 90],
              [250 - o * 110, B - 200 - o * 90],
            ].map((p, i) => (i == 2 && o < 0.05 ? [490, B - 204] : p)),
            shade,
          ) +
          poly(
            [
              [730, B - 200],
              [490, B - 200],
              [490 + o * 330, B - 200 - o * 90],
              [730 + o * 110, B - 200 - o * 90],
            ],
            shade,
          ),
        `transform="translate(0 ${rise(t)})"`,
      ),
    ),
  );
});
