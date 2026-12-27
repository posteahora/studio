import {dark, io, land, list, main, mute, object, paper, place, plates, poly, soft, span, widthOf, words} from '../../objects.js';

// A cutting with its headline marked line by line: "according to", a law, a figure. Only what the source really says. Props: source, lines (two). times: when each line is marked.
export const meta = {duration: 3, live: true};
export const defaults = {source: 'THE SOURCE · 12 MAR', lines: ['68% buy after', 'the third video']};

export const mount = object('chest', [0.7, 1.1], (t, props) => {
  const lines = list(props.lines, 2),
    wide = i => widthOf(lines[i], 84, 700) + 10,
    q = [io(span(t, 0.7, 0.4)), io(span(t, 1.1, 0.4))];
  const s =
    words(props.source, 46, 60, 34, 680, mute) +
    q
      .map((v, i) =>
        v > 0 && lines[i]
          ? poly(
              [
                [40, [172, 262][i] - 70],
                [40 + wide(i) * v + 16, [172, 262][i] - 70],
                [40 + wide(i) * v, [172, 262][i] + 14],
                [28, [172, 262][i] + 14],
              ],
              main,
            )
          : '',
      )
      .join('') +
    lines.map((l, i) => words(l, 44, 172 + i * 90, 84, 700, dark)).join('') +
    [0, 1].map(i => `<rect x="46" y="${304 + i * 32}" width="${[680, 560][i]}" height="12" fill="${soft}"/>`).join('');
  return plates(t, place(150, 1205 + (1 - land(span(t, 0.05, 0.45))) * 800, -2.5, 1, paper(0, 0, 790, 384, s)));
});
