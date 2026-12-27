import {circle, cut, dark, field, light, line, main, mute, object, poly, rise, shade, snap, span, words} from '../../objects.js';

// The old price is crossed out and the tag turns over to the new one. Props: from, to (as they are said). times: the line, the turn.
export const meta = {duration: 3, live: true};
export const defaults = {from: '$99', to: '$49'};

export const mount = object('field', [0.7, 1.05], (t, props) => {
  const sw = Math.sin(t * 4.2) * 5 * Math.exp(-t * 0.6),
    f = span(t, 1.05, 0.4),
    k = Math.abs(Math.cos(f * Math.PI)),
    nw = f > 0.5,
    b = nw ? main : light;
  return field(
    t,
    `<g transform="translate(490 1090) rotate(${sw.toFixed(2)})">` +
      line(`M0 ${-60 + rise(t)}V${110 + rise(t)}`, mute, 8) +
      `<g transform="translate(0 ${100 + rise(t)}) scale(${Math.max(0.02, k).toFixed(3)} 1)">` +
      cut(
        c =>
          poly(
            [
              [-70, 0],
              [70, 0],
              [210, 110],
              [210, 390],
              [-210, 390],
              [-210, 110],
            ],
            c,
          ),
        b,
        520,
        0.12,
        40,
      ) +
      circle(0, 50, 24, dark) +
      (nw
        ? words(props.to, 0, 310, 230, 370, dark, 'middle')
        : words(props.from, 0, 300, 210, 370, dark, 'middle') +
          poly(
            [
              [-180, 296],
              [-180 + 360 * snap(span(t, 0.7, 0.25)), 296 - 93 * snap(span(t, 0.7, 0.25))],
              [-180 + 360 * snap(span(t, 0.7, 0.25)), 322 - 93 * snap(span(t, 0.7, 0.25))],
              [-180, 322],
            ],
            shade,
            `opacity="${t > 0.7 ? 1 : 0}"`,
          )) +
      '</g></g>',
  );
});
