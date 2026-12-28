import {circle, clip, counted, cut, dark, field, group, io, light, main, object, place, rect, rise, soft, span, words} from '../../objects.js';

// A tape measure pulls out while the figure runs with it: furniture, building, delivery. Props: value ("2.40 m"). times[0]: it pulls out.
export const meta = {duration: 3, live: true};
export const defaults = {value: '2.40 m'};

export const mount = object('field', [0.55], (t, props) => {
  const q = io(span(t, 0.55, 1.1)),
    X = 560 * q;
  let k = '';
  for (let i = 0; i <= 28; i++) k += rect(i * 20 + 8, 0, 5, i % 5 ? 26 : 48, dark);
  return field(
    t,
    place(
      320,
      1380 + rise(t),
      -4,
      1,
      clip(rect(0, -200, X + 30, 500, '#000'), rect(0, 10, X, 82, light) + group(k, `transform="translate(${X - 560 - 16} 10)"`)) +
        rect(X - 6, 2, 16, 112, soft) +
        cut(c => `<path d="M-190 100V-60a90 90 0 0 1 90 -90H-30a40 40 0 0 1 40 40V100Z" fill="${c}"/>`, main, 260, 0.17, -60) +
        circle(-92, -24, 62, dark) +
        circle(-92, -24, 26, main) +
        words(counted(props.value, q), 60, -28, 170, 460, light),
    ),
  );
});
