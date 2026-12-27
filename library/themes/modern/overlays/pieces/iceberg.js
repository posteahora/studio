import {bye, clip, cut, dark, edge, fall, field, group, io, land, light, list, main, object, place, poly, span, words} from '../../objects.js';

// The tip stands over the edge, then the big part below opens: "you only see the result". Props: lines (two, on the big part). times[0]: the big part opens.
export const meta = {duration: 3, live: true};
export const defaults = {lines: ['THE WORK', 'NOBODY SEES']};

export const mount = object('field', [0.95], (t, props) => {
  const e = land(span(t, 0.3, 0.55)),
    d = io(span(t, 0.95, 0.7));
  const X = 745,
    Y = edge(745);
  const tip = c =>
      poly(
        [
          [-120, 14],
          [-52, -96],
          [-10, -62],
          [58, -156],
          [128, -18],
        ],
        c,
      ),
    mass = c =>
      poly(
        [
          [-150, 18],
          [150, -20],
          [270, 130],
          [190, 330],
          [-60, 440],
          [-330, 390],
          [-440, 190],
        ],
        c,
      );
  const s = place(
    X,
    Y,
    0,
    1,
    clip(
      poly(
        [
          [-400, -30],
          [600, -160],
          [600, -30 + d * 560],
          [-400, 60 + d * 560],
        ],
        '#000',
      ),
      group(cut(mass, main, 560, 0.2, 70), `transform="translate(0 6)"`),
    ) +
      (d > 0.6
        ? group(
            list(props.lines, 2)
              .map((l, i) => words(l, -90, 205 + i * 86, [104, 84][i], 400, dark, 'middle'))
              .join(''),
            `opacity="${span(t, 1.45, 0.2)}"`,
          )
        : ''),
  );
  const q = 1 - fall(bye());
  return (
    clip(
      poly(
        [
          [0, 0],
          [1080, 0],
          [1080, edge(1080) - 22 + (1 - q) * 900],
          [0, edge(0) - 22 + (1 - q) * 900],
        ],
        '#000',
      ),
      place(X, Y - 6 + (1 - e * q) * 330, 0, 1, cut(tip, light, 220, 0.16, 30)),
    ) + field(t, s)
  );
});
