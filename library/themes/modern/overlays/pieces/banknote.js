import {clip, dark, fall, field, group, land, light, main, object, place, poly, shade, span, words} from '../../objects.js';

// A banknote loses strip after strip: "you lose money", an overpayment, a fee. Props: text (the figure in the corners), sign (in the middle). times[0]: the first strip goes.
export const meta = {duration: 3, live: true};
export const defaults = {text: '100', sign: '$'};

export const mount = object('field', [0.75], (t, props) => {
  const w = 640,
    h = 300;
  const note =
    poly(
      [
        [0, 0],
        [w, 0],
        [w, h],
        [0, h],
      ],
      main,
    ) +
    poly(
      [
        [w * 0.62, 0],
        [w, 0],
        [w, h],
        [w * 0.62 - 90, h],
      ],
      shade,
    ) +
    `<rect x="22" y="22" width="${w - 44}" height="${h - 44}" fill="none" stroke="${dark}" stroke-width="7"/><circle cx="${w / 2}" cy="${h / 2}" r="92" fill="${dark}"/>` +
    words(props.sign, w / 2, h / 2 + 62, 180, 150, light, 'middle') +
    words(props.text, 52, 112, 76, 150, dark) +
    words(props.text, w - 52, h - 48, 76, 150, dark, 'end');
  let s = '';
  for (let i = 0; i < 5; i++) {
    const a = 0.75 + (4 - i) * 0.27,
      f = span(t, a, 0.7),
      x0 = (i * w) / 5,
      x1 = ((i + 1) * w) / 5,
      k = 60;
    s += group(
      clip(
        poly(
          [
            [x0 + (i ? k : 0), -9],
            [x1 + (i < 4 ? k : 0) + 0.6, -9],
            [x1 - (i < 4 ? k : 0) + 0.6, h + 9],
            [x0 - (i ? k : 0), h + 9],
          ],
          '#000',
        ),
        note,
      ),
      i ? `transform="translate(${(f * 70 + (f > 0 ? 14 : 0)).toFixed(1)} ${(fall(f) * 760).toFixed(1)}) rotate(${(f * 16).toFixed(1)} ${x0 + 60} 150)"` : '',
    );
  }
  return field(t, place(215, 1190 + (1 - land(span(t, 0.18, 0.5))) * 500, -5, 1, s));
});
