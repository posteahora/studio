import {check, clip, dark, field, grey, group, land, light, list, main, object, place, poly, rect, rise, snap, soft, span, under, words} from '../../objects.js';

// A phone with the app and two notices that arrive on it: services and apps. Props: title (on the app), items (two {title, text}). times: when each notice arrives.
export const meta = {duration: 3, live: true};
export const defaults = {
  title: 'My business',
  items: [
    {title: 'New client', text: 'Ana booked for today'},
    {title: 'Payment received', text: '$120 from Luis'},
  ],
};

export const mount = object('field', [1, 1.5], (t, props) => {
  const w = 430,
    X = 275;
  const app =
    rect(0, 0, w, 700, '#EDEBE6') +
    rect(0, 0, w, 96, dark) +
    words(props.title, 30, 68, 58, 370, light) +
    [0, 1, 2, 3, 4]
      .map(i => {
        const h = [70, 104, 90, 140, 176][i] * snap(span(t, 0.5 + i * 0.08, 0.4));
        return rect(34 + i * 74, 330 - h, 56, h, i == 4 ? main : soft);
      })
      .join('') +
    rect(30, 360, w - 60, 84, light) +
    rect(30, 460, w - 60, 84, light);
  const nt = (a, y, s, m) => {
    const q = land(span(t, a, 0.4));
    return q > 0
      ? place(
          X + w / 2,
          1290 + y,
          0,
          q,
          poly(
            [
              [-300, -62],
              [320, -62],
              [300, 62],
              [-320, 62],
            ],
            main,
          ) +
            rect(-272, -36, 72, 72, dark) +
            check(-256, -2, 20, main, 11) +
            words(s, -172, 6, 64, 440, dark) +
            words(m, -172, 46, 38, 440, dark),
        )
      : '';
  };
  return field(
    t,
    under(
      group(
        `<rect x="${X - 22}" y="1140" width="${w + 44}" height="900" rx="56" fill="${grey}"/>` + clip(`<rect x="${X}" y="1162" width="${w}" height="860" rx="36"/>`, place(X, 1162, 0, 1, app)),
        `transform="translate(0 ${rise(t)})"`,
      ),
    ) +
      list(props.items, 2)
        .map((n, i) => nt(1 + i * 0.5, 60 + i * 140, n?.title ?? n, n?.text))
        .join(''),
  );
});
