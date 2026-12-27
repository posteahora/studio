import {clamp, cut, field, land, light, line, main, object, place, span, under} from '../../objects.js';

// A heartbeat runs across the field and ends in a heart: doctors, sport, "look after yourself". times[0]: the line starts.
export const meta = {duration: 3, live: true};
export const defaults = {};

export const mount = object('field', [0.35], (t, props) => {
  const p = clamp((t - 0.35) / 1.5),
    d = 'M-40 1420H170l40-50 40 90 50-250 60 330 44-160 30 40H600l26-30 30 50 26-20H760';
  const b = 1 + 0.12 * Math.max(0, Math.sin(t * 8)),
    h = land(span(t, 1.55, 0.35));
  return field(
    t,
    under(
      line(d, main, 18, `stroke-linejoin="round" pathLength="100" stroke-dasharray="100" stroke-dashoffset="${100 - 100 * p}"`) +
        (h > 0
          ? place(
              850,
              1410,
              0,
              h * b * 1.9,
              cut(c => `<path d="M0 50L-50 -2a28 28 0 0 1 50 -32a28 28 0 0 1 50 32z" fill="${c}"/>`, light, 90, 0.1, 8),
            )
          : ''),
    ),
  );
});
