import {circle, clamp, cut, fall, field, light, main, mix, object, place, rect, rise, span, under} from '../../objects.js';

// A magnet draws people in, and they take the main colour: advertising, content, requests. times[0]: it starts to pull.
export const meta = {duration: 3, live: true};
export const defaults = {};

export const mount = object('field', [0.55], (t, props) => {
  let s = '';
  for (let i = 0; i < 9; i++) {
    const a = 0.55 + i * 0.12,
      q = span(t, a, 0.6),
      y0 = [-150, 120, 0, -60, 160, 60, -120, 20, 90][i],
      x0 = [560, 600, 660, 470, 480, 740, 700, 380, 700][i],
      k = fall(q),
      x = mix(x0, 150 + (i % 3) * 44, k),
      y = mix(y0, (i % 2 ? 1 : -1) * 92 + ((i % 3) - 1) * 12, k);
    s += place(x, y, 0, clamp(span(t, 0.2 + i * 0.03, 0.25)), circle(0, -20, 21, q >= 1 ? main : light) + `<path d="M-36 42a36 40 0 0 1 72 0z" fill="${q >= 1 ? main : light}"/>`);
  }
  const u = c => `<path d="M130 -150H-20a150 150 0 0 0 0 300H130V44H-20a44 44 0 0 1 0 -88H130Z" fill="${c}"/>`;
  return field(
    t,
    under(place(300, 1365 + rise(t), 0, 1, place(Math.sin(t * 30) * (t > 0.55 && t < 1.9 ? 2 : 0), 0, 0, 1, cut(u, main, 340, 0.17, -70) + rect(74, -150, 56, 106, light) + rect(74, 44, 56, 106, light)) + s)),
  );
});
