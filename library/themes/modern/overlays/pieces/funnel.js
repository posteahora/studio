import {bar, clamp, cut, dark, fall, field, group, land, light, main, mix, mute, object, place, poly, span, under, words} from '../../objects.js';

// Requests fall into a funnel and three come out: conversion, choosing. Props: from, to (figures from the speech). times[0]: they start to fall.
export const meta = {duration: 3, live: true};
export const defaults = {from: '100', to: '3'};

export const mount = object('field', [0.35], (t, props) => {
  let s = '';
  for (let i = 0; i < 22; i++) {
    const a = 0.35 + i * 0.06,
      q = span(t, a, 0.42),
      x0 = ((i * 97) % 560) - 280,
      k = [4, 11, 18].includes(i);
    if (!q) continue;
    const y = -300 + q * q * 360,
      x = x0 * (1 - 0.72 * clamp((y + 60) / 200));
    if (q < 1) s += bar(x - 17, y - 17, 30, 34, k ? main : mute);
    else if (k) {
      const e = span(t, a + 0.42, 0.38);
      s += bar(mix(x * 0.3, [-150, 0, 150][[4, 11, 18].indexOf(i)], e) - 24, mix(60, 268, fall(e)), 46, 50, main);
    }
  }

  const c = 1.35;
  s +=
    cut(
      q =>
        poly(
          [
            [-310, -90],
            [310, -90],
            [70, 110],
            [70, 196],
            [-70, 226],
            [-70, 110],
          ],
          q,
        ),
      light,
      620,
      0.13,
      60,
    ) +
    words(props.from, 0, 48, 118, 300, dark, 'middle') +
    group(words(props.to, 392, 316, 150, 200, main, 'middle'), `opacity="${clamp(span(t, 1.95, 0.15))}"`);
  return field(t, under(place(500, 1250 + (1 - land(span(t, 0.12, 0.45))) * 600, 0, 1, s)));
});
