import {counted, dark, fade, field, io, light, line, list, main, mute, object, place, poly, rise, span, words} from '../../objects.js';

// A floor plan is drawn and its area runs up in one room: a flat, an office, a new layout. Props: area ("48 m²", from the speech), rooms (two). times: the walls, the area.
export const meta = {duration: 3, live: true};
export const defaults = {area: '48 m²', rooms: ['KITCHEN', 'BEDROOM']};

export const mount = object('field', [0.4, 1.35], (t, props) => {
  const q = io(span(t, 0.4, 0.9)),
    z = span(t, 1.35, 0.3),
    da = v => `stroke-linejoin="miter" pathLength="100" stroke-dasharray="100" stroke-dashoffset="${(100 - 100 * v).toFixed(1)}"`;
  return field(
    t,
    place(
      170,
      1175 + rise(t, 0.05),
      0,
      1,
      fade(
        z,
        poly(
          [
            [14, 14],
            [366, 14],
            [366, 236],
            [14, 236],
          ],
          main,
        ),
      ) +
        line('M0 0H620V380H0Z', light, 18, da(q)) +
        line('M372 0V160M372 236V250H620M372 250H250M170 250H0', light, 12, da(io(span(t, 0.7, 0.7)))) +
        line('M372 160A76 76 0 0 0 296 236M250 250A80 80 0 0 0 170 330V250', mute, 5, da(io(span(t, 1, 0.5)))) +
        (z > 0 ? words(counted(props.area, io(span(t, 1.4, 0.6))), 190, 162, 130, 320, dark, 'middle') : '') +
        fade(
          span(t, 1.2, 0.2),
          list(props.rooms, 2)
            .map((r, i) => words(r, [496, 440][i], [140, 336][i], 54, [210, 300][i], mute, 'middle'))
            .join(''),
        ),
    ),
  );
});
