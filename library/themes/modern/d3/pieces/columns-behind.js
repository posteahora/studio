import {bye, dark, fall, land, light, main, object, span, words} from '../../objects.js';
import {column, entries, largest, shown} from '../../charts.js';

// Three columns grow behind the speaker, the tallest rises above the head with the record on it. Once in a video. The entry
// takes "behind": "person"; the head has to leave room above it (the hair below y 420). Props: items (three {value, show}, the record last), prefix, suffix, thousands. times: each column.
export const meta = {duration: 3.5, live: true};
export const defaults = {items: [{value: 90}, {value: 130}, {value: 180}]};
const PLACES = [[120, 190], [690, 190], [268, 470]];

export const mount = object('chest', [.25, .7, 1.3], (t, props) => {
  const items = entries(props.items, 3), most = largest(items);
  return items.map((d, i) => ({d, i})).sort((a, b) => (b.i === 2) - (a.i === 2)).map(({d, i}) => {
    const [x, w] = PLACES[i], hot = i === 2, q = land(span(t, [.25, .7, 1.3][i], .6)), end = 2100 - Math.min(hot ? 1850 : 1500, 1850 * d.value / most), y = 2100 - (2100 - end) * q + fall(bye(-.05 + (2 - i) * .05, .38)) * (2200 - end);
    return q <= 0 ? '' : column(x, w, y, 2200, hot ? main : light) + words(shown(d, props, q), x + w / 2, y + (hot ? 172 : 150), hot ? 165 : 120, w - 24, dark, 'middle');
  }).join('');
});
