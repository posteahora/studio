import {clamp, dark, fall, group, io, land, light, list, main, mute, object, place, plates, poly, span, text, words} from '../../objects.js';

// A numbered card for each point; it flies off when the next one is named. Props: items (up to three words), kicker (small, over each). times: when the second and the third are named.
export const meta = {duration: 3, live: true};
export const defaults = {items: ['PRICE', 'OFFER', 'CLOSING'], kicker: 'MISTAKE'};

export const mount = object('chest', [0.85, 1.6], (t, props) => {
  let s = '';
  const X = list(props.items, 3);
  for (let i = X.length - 1; i >= 0; i--) {
    const f = i < X.length - 1 ? span(t, 0.85 + i * 0.75, 0.5) : 0,
      d = clamp(i - (i > 0 ? io(span(t, 0.85, 0.4)) : 0) - (i > 1 ? io(span(t, 1.6, 0.4)) : 0), 0, 2);
    if (f >= 1) continue;
    s += place(
      470 + d * 30 + fall(f) * 900,
      1385 - d * 26 + (1 - land(span(t, 0.06 + i * 0.05, 0.45))) * 700,
      -3 + d * 3.5 + f * 24,
      1,
      poly(
        [
          [-290, -150],
          [310, -150],
          [290, 150],
          [-310, 150],
        ],
        dark,
      ) +
        poly(
          [
            [-290, -150],
            [-60, -150],
            [-104, 150],
            [-310, 150],
          ],
          main,
        ) +
        text(i + 1, -196, 92, 250, dark, 'middle') +
        group(words(props.kicker, -40, -34, 66, 320, mute) + words(X[i], -44, 82, 142, 325, light), `opacity="${clamp(1.6 - d * 2)}"`),
    );
  }
  return plates(t, s);
});
