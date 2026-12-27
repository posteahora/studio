import {cut, dark, fall, field, io, light, line, main, object, place, poly, rect, rise, soft, span, under} from '../../objects.js';

// Arrows bounce off a shield and a tick is drawn on it: a guarantee, insurance, a contract. times: each of the three hits.
export const meta = {duration: 3, live: true};
export const defaults = {};

export const mount = object('field', [0.7, 1.05, 1.4], (t, props) => {
  let s = '';
  [
    [0.7, -1, -60],
    [1.05, 1, 10],
    [1.4, -1, 60],
  ].forEach(([a, k, y]) => {
    const q = span(t, a, 0.22),
      b = span(t, a + 0.22, 0.55);
    if (!q || b >= 1) return;
    const x = k * (b > 0 ? 205 + b * 230 : 205 + (1 - q) * 520),
      Y = y + (b > 0 ? fall(b) * 520 - b * 90 : 0);
    s +=
      `<g transform="translate(${x} ${Y}) rotate(${k < 0 ? 0 : 180}) rotate(${b * k * 200})">` +
      rect(-190, -8, 170, 16, light) +
      poly(
        [
          [0, 0],
          [-44, -25],
          [-44, 25],
        ],
        light,
      ) +
      poly(
        [
          [-190, -8],
          [-226, -34],
          [-180, -34],
          [-150, -8],
        ],
        soft,
      ) +
      poly(
        [
          [-190, 8],
          [-226, 34],
          [-180, 34],
          [-150, 8],
        ],
        soft,
      ) +
      '</g>';
  });
  const hit = [0.92, 1.27, 1.62].reduce((m, a) => m + (t > a ? Math.sin((t - a) * 40) * Math.exp(-(t - a) * 11) * 9 : 0), 0);
  const sh = c => `<path d="M0 -205C60 -165 120 -150 168 -148V10C168 110 80 172 0 212C-80 172 -168 110 -168 10V-148C-120 -150 -60 -165 0 -205Z" fill="${c}"/>`;
  return field(
    t,
    under(
      place(
        500,
        1370 + rise(t),
        0,
        1,
        place(
          hit,
          0,
          0,
          1,
          cut(sh, main, 420, 0.17, 10) + line('M-74 4l52 56 98-116', dark, 34, `pathLength="100" stroke-dasharray="100" stroke-dashoffset="${100 - 100 * io(span(t, 1.75, 0.35))}" opacity="${t > 1.75 ? 1 : 0}"`),
        ) + s,
      ),
    ),
  );
});
