import {bar, circle, clip, counted, dark, io, land, leaving, light, main, mix, object, place, snap, span, wipe, words} from '../../objects.js';

// People gather round the head and the count runs up: students, clients. Props: value (a figure from the speech), label. times[0]: the count starts.
export const meta = {duration: 3, live: true, wraps: true};
export const defaults = {value: '+1,200', label: 'STUDENTS'};

export const mount = object('around', [0.35], (t, props) => {
  let s = '';
  const n = 11,
    q = io(span(t, 0.5, 1.1));
  for (let i = 0; i < n; i++) {
    const o = (i * 4) % n,
      k = land(span(t, 0.15 + o * 0.085, 0.4)),
      a = ((188 + i * (164 / (n - 1))) * Math.PI) / 180,
      x = 540 + Math.cos(a) * 440 * mix(0.5, 1, k),
      y = 860 + Math.sin(a) * (i % 2 ? 610 : 520) * mix(0.6, 1, k),
      b = [light, main, dark][i % 3],
      f = b == dark ? main : dark;
    s += place(x, y, 0, k * leaving(t, o * 0.5), circle(0, 0, 70, b) + clip(`<circle r="70"/>`, circle(0, -14, 26, f) + `<path d="M-50 74a50 52 0 0 1 100 0z" fill="${f}"/>`));
  }
  return [
    s,
    wipe(
      t,
      t > 0.35
        ? place(
            (1 - snap(span(t, 0.35, 0.45))) * -900,
            0,
            0,
            1,
            bar(120, 1250, 790, 190, dark) + words(q >= 1 ? props.value : counted(props.value, q), 175, 1391, 140, 330, main) + words(props.label, 880, 1391, 104, 350, light, 'end'),
          )
        : '',
      1,
    ),
  ];
});
