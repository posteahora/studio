import {bye, circle, cut, dark, fall, field, light, line, main, object, place, poly, rect, rise, span, text, under} from '../../objects.js';

// Products drop into a cart, the counter follows, and it drives off: a shop, "add to cart". times: when each of the three drops in.
export const meta = {duration: 3, live: true};
export const defaults = {};

export const mount = object('field', [0.55, 0.9, 1.25], (t, props) => {
  const c = [0.55, 0.9, 1.25],
    n = c.filter(a => t > a + 0.3).length,
    go = fall(bye(-0.38, 0.4)),
    b = n ? Math.max(0, 1 - (t - c[n - 1] - 0.3) * 5) : 0;
  const it = [
    [-120, 130, main],
    [10, 170, light],
    [130, 120, main],
  ];
  return field(
    t,
    under(
      place(
        470 + go * 900,
        1330 + rise(t) + b * 8,
        0,
        1,
        it
          .map(([x, h, f], i) => {
            const q = span(t, c[i], 0.3);
            return q > 0
              ? place(
                  x,
                  80 - (1 - fall(q)) * 480,
                  0,
                  1,
                  cut(e => rect(-55, -h, 110, h, e), f, 130, 0.15, 10),
                )
              : '';
          })
          .join('') +
          line('M-290 -110H-222L-160 160H200', light, 20) +
          poly(
            [
              [-212, -20],
              [236, -20],
              [196, 112],
              [-182, 112],
            ],
            light,
          ) +
          line('M-120 -16l16 124M-30 -16l6 124M60 -16l-6 124M150 -16l-16 124', dark, 8) +
          circle(-110, 212, 34, light) +
          circle(150, 212, 34, light) +
          circle(-110, 212, 12, dark) +
          circle(150, 212, 12, dark) +
          (n ? place(268, -70, 0, 1 + b * 0.3, circle(0, 0, 62, main) + text(n, 0, 32, 96, dark, 'middle')) : ''),
      ),
    ),
  );
});
