import {bar, dark, fade, io, land, light, mute, object, place, span, words} from '../../objects.js';
import {arc, entries, LEFT, page, parts, title} from '../../charts.js';

// A ring opens into the parts of a whole; the first part stays in the main colour with its share in the middle, the others
// move apart. For where clients come from, where the money goes. Props: title, items (two to five {label, value}; put the one
// you speak about first). The shares are worked out from the values. times: when the first part stands out.
export const meta = {duration: 4.5, live: true, opens: true};
export const defaults = {title: 'Where they come from', items: [{label: 'Instagram', value: 46}, {label: 'Search', value: 28}, {label: 'Contacts', value: 16}, {label: 'Other', value: 10}]};

export const mount = object('screen', [1.75], (t, props) => {
  const items = entries(props.items, 5), sum = Math.max(1e-9, items.reduce((s, d) => s + d.value, 0)), fills = parts(mute), out = land(span(t, 1.75, .4)), open = io(span(t, .45, 1.1));
  let from = 0;
  const pieces = items.map((d, i) => {
    const a = from * 2 * Math.PI * open, b = (from += d.value / sum) * 2 * Math.PI * open, m = (a + b) / 2, move = i ? 34 * out : 0;
    return place(Math.sin(m) * move, -Math.cos(m) * move, 0, 1, arc(470, 850, 320 + (i ? 0 : 22 * out), 155 + (i ? 0 : 22 * out), a + .012, b - .012, fills[i]));
  });
  const legend = items.map((d, i) => fade(span(t, .7 + i * .22, .25), place(LEFT + (i % 2) * 405, 1300 + Math.floor(i / 2) * 86, 0, 1, bar(0, -44, 44, 50, fills[i], .2) + words(`${d.label} ${Math.round(d.value / sum * 100)}%`, 72, 0, 66, 316, !i || out < .3 ? dark : mute))));
  return page(t, light, title(t, props.title, dark) + pieces.join('') + words(`${Math.round((items[0]?.value ?? 0) / sum * 100 * open)}%`, 470, 908, 170, 300, dark, 'middle') + legend.join(''));
});
