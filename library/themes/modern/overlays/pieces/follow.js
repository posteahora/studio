import {dark, io, land, light, main, mix, object, place, plates, poly, snap, span, words} from '../../objects.js';

// A cursor presses the button and it changes: the end of the video. Props: text, done. times[0]: the cursor sets off.
export const meta = {duration: 3, live: true};
export const defaults = {text: 'FOLLOW', done: 'FOLLOWING'};

export const mount = object('chest', [0.55], (t, props) => {
  const q = land(span(t, 0.1, 0.45)),
    c = io(span(t, 0.55, 0.6)),
    p = t > 1.2 && t < 1.38 ? 0.93 : 1,
    on = t > 1.3;
  const x = mix(980, 640, c),
    y = mix(1720, 1400, c);
  return plates(
    t,
    place(
      540,
      1335,
      0,
      q * p,
      poly(
        [
          [-300, -84],
          [340, -84],
          [300, 84],
          [-340, 84],
        ],
        on ? dark : main,
      ) + (on ? `<path d="M-262 4l32 34 58-74" fill="none" stroke="${main}" stroke-width="20"/>` + words(props.done, 58, 42, 118, 420, light, 'middle') : words(props.text, 0, 50, 148, 520, dark, 'middle')),
    ) +
      (on
        ? [0, 1, 2, 3, 4, 5]
            .map(i => {
              const e = snap(span(t, 1.3, 0.5)),
                a = (i * 60 * Math.PI) / 180 + 0.4;
              return `<g transform="translate(${540 + Math.cos(a) * (330 + e * 110)} ${1335 + Math.sin(a) * (110 + e * 100)}) rotate(${i * 60 + 23})"><rect x="0" y="-7" width="${64 * (1 - e)}" height="14" fill="${main}"/></g>`;
            })
            .join('')
        : '') +
      place(x, y, 0, t > 1.2 && t < 1.38 ? 0.9 : 1, `<path d="M0 0L0 132L32 104L54 156L82 144L60 94L104 92Z" fill="${light}" stroke="${dark}" stroke-width="9" stroke-linejoin="round"/>`),
  );
});
