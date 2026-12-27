import {circle, dark, fall, field, light, list, main, object, place, poly, rect, rise, span, words} from '../../objects.js';

// A ticket loses its stub: a webinar, a meeting, a launch. Props: lines (what it is, when, a note). times[0]: the stub tears off.
export const meta = {duration: 3, live: true};
export const defaults = {lines: ['LIVE CLASS', 'THURSDAY 19:00', 'Few places left']};

export const mount = object('field', [1.3], (t, props) => {
  const f = span(t, 1.3, 0.7),
    z = [];
  for (let i = 0; i <= 12; i++) z.push([212 + (i % 2 ? 9 : -3), -160 + (i * 320) / 12]);
  const body = poly([[-350, -160], ...z, [-350, 160]], main) + circle(-350, 0, 40, dark),
    stub = poly([...z, [380, 160], [380, -160]], light) + circle(380, 0, 40, dark) + [0, 1, 2, 3, 4, 5, 6].map(i => rect(262 + [0, 18, 28, 48, 60, 68, 84][i], -110, [10, 6, 14, 6, 4, 10, 4][i], 220, dark)).join('');
  return field(
    t,
    place(
      490,
      1365 + rise(t),
      -4,
      1,
      body +
        list(props.lines, 3)
          .map((l, i) => words(l, -286, [-52, 60, 122][i], [62, 104, 44][i], 470, dark))
          .join('') +
        place(f * 40 + (f > 0 ? 14 : 0), fall(f) * 640, f * 18, 1, stub),
    ),
  );
});
