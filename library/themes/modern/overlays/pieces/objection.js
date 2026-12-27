import {bar, dark, land, light, main, object, place, plates, poly, span, words} from '../../objects.js';

// The client's words on a dark plate, then yours on one in the main colour. Props: question, answer. times: when each is said.
export const meta = {duration: 3, live: true};
export const defaults = {question: "Isn't it expensive?", answer: 'Compared to what?'};

export const mount = object('chest', [0.25, 1.05], (t, props) => {
  const b = (x, y, w, s, f, c, a, r) => {
    const q = land(span(t, a, 0.36));
    return q > 0
      ? place(
          x + (r ? w : 0),
          y + 110,
          0,
          q,
          place(
            -(r ? w : 0),
            -110,
            0,
            1,
            bar(0, 0, w, 122, f) +
              poly(
                r
                  ? [
                      [w - 70, 118],
                      [w - 6, 118],
                      [w + 2, 172],
                    ]
                  : [
                      [20, 118],
                      [86, 118],
                      [4, 172],
                    ],
                f,
              ) +
              words(s, w / 2 + 15, 86, 80, w - 70, c, 'middle'),
          ),
        )
      : '';
  };
  return plates(t, b(90, 1215, 590, props.question, dark, light, 0.25) + b(330, 1405, 600, props.answer, main, dark, 1.05, 1));
});
