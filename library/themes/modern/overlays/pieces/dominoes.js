import {cut, dark, fall, field, grey, land, light, main, object, poly, span} from '../../objects.js';

// A row of dominoes falls, the last one in the main colour: a mistake with consequences, a first step that starts everything. times[0]: the first one tips.
export const meta = {duration: 3, live: true};
export const defaults = {};

export const mount = object('field', [0.75], (t, props) => {
  let s = '';
  const N = 6,
    w = 54,
    h = 290,
    gap = 126,
    base = 1555;
  for (let i = 0; i < N; i++) {
    const a = 0.75 + i * 0.17,
      q = span(t, a, 0.34),
      r = (i < N - 1 ? 62 : 88) * fall(q) ** 0.7,
      x = 112 + i * gap,
      f = i == N - 1 ? main : light,
      e = land(span(t, 0.18 + i * 0.04, 0.4));
    s +=
      `<g transform="translate(${x + w} ${base + (1 - e) * 600}) rotate(${r})">` +
      cut(
        c =>
          poly(
            [
              [-w, -h],
              [0, -h],
              [0, 0],
              [-w, 0],
            ],
            c,
          ),
        f,
        w * 1.6,
        0.18,
        -w * 0.8,
      ) +
      `<rect x="${-w}" y="${-h / 2 - 3}" width="${w}" height="6" fill="${dark}"/><circle cx="${-w / 2}" cy="${-h * 0.75}" r="9" fill="${dark}"/><circle cx="${-w / 2}" cy="${-h * 0.3}" r="9" fill="${dark}"/><circle cx="${-w / 2}" cy="${-h * 0.18}" r="9" fill="${dark}"/></g>`;
  }
  return field(t, s + `<rect x="90" y="${base}" width="900" height="8" fill="${grey}"/>`);
});
