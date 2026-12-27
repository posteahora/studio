import {circle, dark, fade, io, light, line, main, mute, object, rect, span, words} from '../../objects.js';
import {entries, figure, largest, LEFT, page, path, shown, title, up} from '../../charts.js';

// Two lines leave the same point: one goes up evenly, the other bends away, and the gap between them fills. For investing,
// habits, learning. The ends follow the figures; the bend is only drawn. Props: title, a and b ({label, value, show}), prefix,
// suffix, thousands. times: the lines, the first figure, the second.
export const meta = {duration: 4.5, live: true, opens: true};
export const defaults = {title: '10 years later', a: {label: 'Saving', value: 24, show: '$24k'}, b: {label: 'Investing', value: 48, show: '$48k'}};

export const mount = object('screen', [.5, 1.95, 2.1], (t, props) => {
  const [A] = entries(props.a, 1), [B] = entries(props.b, 1); if (!A || !B) return page(t, dark, title(t, props.title));
  const q = io(span(t, .5, 1.5)), most = largest([A, B]), n = 40, one = [], two = [];
  for (let i = 0; i <= n * q; i++) { const k = i / n; one.push([90 + k * 600, 1340 - k * 610 * A.value / most]); two.push([90 + k * 600, 1340 - (Math.exp(k * 2.1) - 1) / (Math.exp(2.1) - 1) * 610 * B.value / most]); }
  const a = one.at(-1), b = two.at(-1), low = A.value / most < .3, ay = 1340 - 610 * A.value / most + 175, by = 1340 - 610 * B.value / most + 30;
  return page(t, dark, title(t, props.title, light, 120) + rect(LEFT - 16, 1400, 810, 8, mute) + `<path d="${path(two)}L${path(one.slice().reverse()).slice(1)}Z" fill="${main}" opacity=".22"/>` + line(path(one), mute, 20) + line(path(two), main, 30, 'stroke-linejoin="round"') + circle(a[0], a[1], 26, mute) + circle(b[0], b[1], 36, main) +
    fade(span(t, 1.95, .25), (low ? words(`${A.label} ${shown(A, props)}`, 870, 1386, 70, 560, light, 'end') : words(A.label, 870, ay - 88, 70, 330, mute, 'end') + words(shown(A, props), 870, ay, 96, 330, light, 'end'))) + fade(span(t, 2.15, .2), words(B.label, 600, by - 160, 76, 500, light, 'end')) + up(t, 2.1, shown(B, props), 610, by, 170, 500, main, 'end'));
});
