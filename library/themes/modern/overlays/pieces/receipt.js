import {clip, dark, field, grey, group, light, list, main, mute, object, place, poly, rect, rise, snap, span, words} from '../../objects.js';

// A receipt prints its lines and marks the total: a quote, monthly costs. Props: title, items (up to three [name, amount]), total ([name, amount]). times: it prints, the total is marked.
export const meta = {duration: 3, live: true};
export const defaults = {
  title: 'RECEIPT',
  items: [
    ['Design', '300'],
    ['Ads', '450'],
    ['Support', '120'],
  ],
  total: ['TOTAL', '$870'],
};

export const mount = object('field', [0.35, 1.4], (t, props) => {
  const h = 400,
    p = snap(span(t, 0.35, 1.1)),
    z = [];
  for (let i = 0; i <= 20; i++) z.push([215 - i * 21.5, h + (i % 2 ? 0 : 16)]);
  const X = list(props.items, 3).map(row => list(row, 2)),
    total = list(props.total, 2);
  const pp =
    poly([[-215, -20], [215, -20], ...z], light) +
    X.map(([a, b], i) => words(a, -180, 150 + i * 56, 52, 215, dark) + words(b, 180, 150 + i * 56, 52, 130, dark, 'end')).join('') +
    words(props.title, 0, 84, 60, 360, mute, 'middle') +
    (t > 1.4
      ? poly(
          [
            [-196, 300],
            [-196 + 392 * snap(span(t, 1.4, 0.3)), 300],
            [-208 + 392 * snap(span(t, 1.4, 0.3)), 376],
            [-208, 376],
          ],
          main,
        )
      : '') +
    words(total[0], -180, 362, 70, 185, dark) +
    words(total[1], 180, 362, 70, 160, dark, 'end');
  return field(
    t,
    place(
      490,
      1172 + rise(t, 0.05),
      0,
      1,
      `<rect x="-275" y="-10" width="550" height="44" rx="22" fill="${grey}"/>` +
        clip(rect(-300, 14, 600, 500, '#000'), group(pp, `transform="translate(0 ${((p - 1) * 430 + 8).toFixed(1)})"`)) +
        rect(-240, 8, 480, 10, '#000'),
    ),
  );
});
