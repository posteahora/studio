import {dark, field, group, land, light, line, main, num, object, place, rise, snap, span, words} from '../../objects.js';

// A share is cut out of a coin and named: taxes, a fee, a percentage. Props: total, taken, share (0.1 to 0.45, the size of the slice), label. times: the slice moves out, the label opens.
export const meta = {duration: 3, live: true};
export const defaults = {total: '$100', taken: '30', share: 0.3, label: 'TAXES'};

export const mount = object('field', [0.8, 1.2], (t, props) => {
  const r = 190,
    q = land(span(t, 0.8, 0.45)),
    A = num(props.share, 0.1, 0.45, 0.3) * 2 * Math.PI,
    m = A / 2 - Math.PI / 2;
  return field(
    t,
    place(
      380,
      1370 + rise(t),
      0,
      1,
      `<path d="M0 0L${r * Math.sin(A)} ${-r * Math.cos(A)}A${r} ${r} 0 1 1 0 ${-r}Z" fill="${light}"/>` +
        words(props.total, -62, 84, 110, 200, dark, 'middle') +
        place(
          Math.cos(m) * 46 * q,
          Math.sin(m) * 46 * q,
          0,
          1,
          `<path d="M0 0L0 ${-r}A${r} ${r} 0 0 1 ${r * Math.sin(A)} ${-r * Math.cos(A)}Z" fill="${main}"/>` + words(props.taken, Math.cos(m) * 108, Math.sin(m) * 108 + 30, 96, 110, dark, 'middle'),
        ),
    ) + (t > 1.2 && props.label ? group(line('M610 1262H680', main, 10) + words(props.label, 700, 1290, 86, 300, light), `transform="translate(${(1 - snap(span(t, 1.2, 0.4))) * 500} 0)"`) : ''),
  );
});
