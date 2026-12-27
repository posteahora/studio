import {bar, dark, land, light, main, mute, object, place, plates, poly, snap, span, words} from '../../objects.js';
import {entries, shown} from '../../charts.js';

// Two plates on the chest: the old figure is struck out and the new one, larger, slides over it. For time, a price, a weight.
// Props: was and now ({label, value, show}), prefix, suffix, thousands. times: the strike, the new figure.
export const meta = {duration: 3.5, live: true};
export const defaults = {was: {label: 'Before', show: '3 h'}, now: {label: 'Now', show: '20 min'}};

export const mount = object('chest', [1.2, 1.35], (t, props) => {
  const [a] = entries(props.was, 1), [b] = entries(props.now, 1), x = snap(span(t, 1.2, .5)), q = snap(span(t, .1, .45)), k = snap(span(t, 1.35, .45)); if (!a || !b) return '';
  const old = bar(120, 1230, 330, 220, dark, .2) + words(a.label, 176, 1296, 58, 230, mute) + words(shown(a, props), 166, 1420, 150, 232, light) + (x > 0 ? poly([[160, 1376], [160 + 236 * x, 1376 - 26 * x], [160 + 236 * x, 1392 - 26 * x], [160, 1392]], main) : '');
  const fresh = bar(420, 1200, 400, 262, main, .11) + words(b.label, 474, 1276, 68, 300, dark) + words(shown(b, props), 456, 1424, 176, 340, dark);
  return plates(t, place((1 - q) * -900, 0, 0, 1, old) + (k > 0 ? place((1 - k) * 900, 0, 0, 1, fresh) : ''));
});
