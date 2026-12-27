import {cut, dark, field, io, land, light, main, mix, object, place, poly, span} from '../../objects.js';

// A key goes in, turns, and the padlock springs open: a secret, access, "the key to". times[0]: the key moves.
export const meta = {duration: 3, live: true};
export const defaults = {};

export const mount = object('field', [0.55], (t, props) => {
  const k = io(span(t, 0.55, 0.45)),
    r = io(span(t, 1.05, 0.3)),
    o = land(span(t, 1.38, 0.4));
  const s =
    `<g transform="translate(0 ${-o * 62}) rotate(${o * 0})"><path d="M-92 20V-70a92 92 0 0 1 184 0V${20 - 0}" fill="none" stroke="${light}" stroke-width="44"/>${o > 0 ? `<rect x="66" y="${-30}" width="56" height="60" fill="${dark}"/>` : ''}</g>` +
    cut(
      c =>
        poly(
          [
            [-165, 0],
            [165, 0],
            [165, 250],
            [-165, 250],
          ],
          c,
        ),
      main,
      420,
      0.18,
      20,
    ) +
    `<circle cy="104" r="34" fill="${dark}"/>` +
    poly(
      [
        [-14, 110],
        [14, 110],
        [24, 186],
        [-24, 186],
      ],
      dark,
    ) +
    `<g transform="translate(${mix(520, 0, k)} 104)"><g transform="rotate(${r * 90})">${k < 1 || 1 ? `<rect x="0" y="-11" width="190" height="22" fill="${light}"/><rect x="26" y="8" width="20" height="30" fill="${light}"/><rect x="58" y="8" width="20" height="22" fill="${light}"/><circle cx="230" r="58" fill="none" stroke="${light}" stroke-width="30"/>` : ''}</g></g>`;
  return field(t, place(470, 1290 + (1 - land(span(t, 0.12, 0.5))) * 600, 0, 1, s));
});
