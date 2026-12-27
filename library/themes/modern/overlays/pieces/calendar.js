import {clip, dark, fall, field, group, land, light, list, main, object, place, poly, shade, span, words} from '../../objects.js';

// Calendar leaves are cut off one after another: "until Friday", "three days left". Props: days (one to three, the last stays), month (small, optional). times: when each leaf goes.
export const meta = {duration: 3, live: true};
export const defaults = {days: ['3', '2', '1'], month: ''};

export const mount = object('field', [0.8, 1.45], (t, props) => {
  const w = 400,
    h = 390,
    days = list(props.days, 3);
  const sheet = d =>
    poly(
      [
        [0, 70],
        [w, 70],
        [w, h],
        [0, h],
      ],
      light,
    ) + words(d, w / 2, h - 46, 300, 330, dark, 'middle');
  let s = sheet(days.at(-1));
  [
    [days.at(-2), 1.45],
    [days.at(-3), 0.8],
  ].forEach(([d, a]) => {
    if (d === undefined) return;
    const f = span(t, a, 0.5);
    if (f < 1) {
      s += group(
        clip(
          poly(
            [
              [0, 0],
              [w + 9, 0],
              [w + 9, h * 0.42],
              [0, h * 0.78],
            ],
            '#000',
          ),
          sheet(d),
        ),
        `transform="translate(${f * 330} ${-f * 40 + fall(f) * 620}) rotate(${f * 28})"`,
      );
      s += group(
        clip(
          poly(
            [
              [0, h * 0.78],
              [w + 9, h * 0.42],
              [w + 9, h + 9],
              [0, h + 9],
            ],
            '#000',
          ),
          sheet(d),
        ),
        `transform="translate(${-f * 60} ${fall(span(t, a + 0.05, 0.45)) * 700}) rotate(${-f * 14})"`,
      );
    }
  });
  s +=
    poly(
      [
        [0, 0],
        [w, 0],
        [w, 84],
        [0, 84],
      ],
      main,
    ) +
    poly(
      [
        [w * 0.6, 0],
        [w, 0],
        [w, 84],
        [w * 0.6 - 22, 84],
      ],
      shade,
    ) +
    [90, 310].map(x => `<rect x="${x - 13}" y="-30" width="26" height="66" fill="${light}"/>`).join('');
  s += words(props.month, w / 2, 64, 58, 170, dark, 'middle');
  return field(t, place(340, 1170 + (1 - land(span(t, 0.15, 0.5))) * 500, -4, 1, s));
});
