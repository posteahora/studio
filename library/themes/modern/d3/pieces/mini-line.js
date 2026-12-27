import {circle, dark, field, io, light, line, list, main, num, object, span, under} from '../../objects.js';
import {counted, drawn, path, pop, tag} from '../../charts.js';

// A line climbs along the dark field under the face while the amount counts with it. For income, savings, traffic. Props:
// points (three to twelve figures), value (the amount as it is written). times: when the line starts.
export const meta = {duration: 3.5, live: true};
export const defaults = {points: [10, 14, 12, 20, 18, 29, 38], value: '$12,400'};

export const mount = object('field', [.4], (t, props) => {
  const values = list(props.points, 12).map(v => num(v, 0, 1e12, 0)), most = Math.max(1e-9, ...values), q = io(span(t, .4, 1.3)); if (values.length < 2) return field(t, '');
  const way = drawn(values.map((v, i) => [-40 + 840 * i / (values.length - 1), 1540 - 300 * v / most]), q), tip = way.at(-1);
  return field(t, under(line(path(way), main, 26, 'stroke-linejoin="round"') + circle(tip[0], tip[1], 32, light) + circle(tip[0], tip[1], 14, dark)) + tag(350, 1300, counted(props.value, q), 130, 460, light, dark, pop(t, .55)));
});
