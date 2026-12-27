import {fade, field, land, light, list, main, num, object, span, under, words} from '../../objects.js';
import {column, up} from '../../charts.js';

// Small columns on the dark field under the face, the last one far above the others, with the result beside them. For one
// figure while the face matters more. Props: values (two to six), note (the result), small (a few words under it).
// times: the columns rise, the last one, the result.
export const meta = {duration: 3.5, live: true};
export const defaults = {values: [18, 26, 22, 38, 100], note: '×4', small: 'in a year'};

export const mount = object('field', [.35, 1.5, 1.75], (t, props) => {
  const values = list(props.values, 6).map(v => num(v, 0, 1e12, 0)), n = values.length, most = Math.max(1e-9, ...values), step = Math.min(132, 468 / Math.max(1, n - 1));
  const bars = values.map((v, i) => { const hot = i === n - 1, q = land(span(t, hot ? 1.5 : .35 + i * .14, .45)); return q > 0 ? column(124 + i * step * .88, Math.min(hot ? 116 : 96, step * .8), 1480 - Math.max(6, v / most * 280) * q, 1480, hot ? main : light) : ''; });
  return field(t, under(bars.join('')) + up(t, 1.75, props.note, 672, 1390, 220, 178, main) + fade(span(t, 1.95, .2), words(props.small, 674, 1466, 64, 178, light)));
});
