import {bar, clamp, clip, dark, group, light, main, object, place, plates, poly, shade, snap, span, words} from '../../objects.js';

// An arrow lands and keeps nudging down, with where to go beside it: the link in the profile, the button below. Props: text. times[0]: the words open.
export const meta = {duration: 3, live: true};
export const defaults = {text: 'Link in bio'};

export const mount = object('chest', [0.5], (t, props) => {
  const q = snap(span(t, 0.15, 0.45)),
    b = t > 0.6 ? Math.abs(Math.sin((t - 0.6) * 4.2)) * 26 : 0,
    A =
      poly(
        [
          [-50, -360 * q],
          [50, -360 * q - 24],
          [50, -112],
          [128, -134],
          [0, 0],
          [-128, -78],
          [-50, -90],
        ],
        main,
      ) +
      poly(
        [
          [6, -360 * q - 13],
          [50, -360 * q - 24],
          [50, -112],
          [128, -134],
          [0, 0],
          [6, -60],
        ],
        shade,
      );
  return plates(
    t,
    place(250, 1600 - b, 0, 1, group(A, `opacity="${clamp(q * 4)}"`)) +
      clip(
        poly(
          [
            [0, 1215],
            [360 + 640 * snap(span(t, 0.5, 0.4)), 1215],
            [330 + 640 * snap(span(t, 0.5, 0.4)), 1360],
            [0, 1360],
          ],
          '#000',
        ),
        t > 0.5 ? bar(370, 1222, 540, 126, dark) + words(props.text, 655, 1312, 84, 470, light, 'middle') : '',
      ),
  );
});
