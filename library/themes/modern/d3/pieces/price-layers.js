import {clip, dark, deep, fade, fall, light, line, main, mute, object, plain, poly, rect, span, words} from '../../objects.js';
import {entries, page, parts, pop, tag, title} from '../../charts.js';

// Slabs fall one on another, each for a part of the price, and the total lands on top. For what a job, a product or a service
// is made of. Props: title, items (two to five {label, value, show}, from the bottom; the last one in the main colour), total,
// prefix, suffix, thousands. Without prefix or suffix the parts are shown as shares. times: each slab, then the total.
export const meta = {duration: 4.5, live: true, opens: true};
export const defaults = {title: 'What you pay for', items: [{label: 'Materials', value: 30}, {label: 'Work', value: 25}, {label: 'Delivery', value: 10}, {label: 'Profit', value: 35}], total: '$100'};
const at = p => { const n = Math.max(1, entries(p.items, 5).length); return Array.from({length: n + 1}, (_, i) => .45 + i * .36 + (i === n ? .16 : 0)); };

export const mount = object('screen', at, (t, props, m) => {
  const items = entries(props.items, 5), n = items.length, sum = Math.max(1e-9, items.reduce((s, d) => s + d.value, 0)), fills = parts(mute).slice(1), tall = items.map(d => Math.max(d.value / sum * 760, 16));
  let y = 1430;
  const slabs = items.map((d, i) => {
    const q = span(t, m[i], .28), h = tall[i], top = y - (1 - fall(q)) * 900, hot = i === n - 1, middle = y - h / 2 - 14; y -= h;
    if (q <= 0) return '';
    const room = Math.min(1, h / 128), small = room < .85, share = d.show ?? (props.prefix || props.suffix ? `${plain(props.prefix)}${d.value}${plain(props.suffix)}` : `${Math.round(d.value / sum * 100)}%`);      // a thin slab takes one line
    return clip(rect(-200, 450, 1500, 1500, '#000'), poly([[110, top - h + 30], [470, top - h - 18], [470, top - 18], [110, top + 30]], hot ? main : fills[i % fills.length])) +
      fade(span(t, m[i] + .26, .2), line(`M486 ${middle}H560`, dark, 6) + (small ? words(`${d.label} ${share}`, 582, middle + 20, Math.max(40, Math.min(62, h * .8)), 290, hot ? deep : dark) : words(d.label, 582, middle - 4, 78, 290, hot ? deep : dark) + words(share, 582, middle + 60, 62, 290, mute)));
  });
  return page(t, light, title(t, props.title, dark, 100) + slabs.join('') + tag(290, y - 90, props.total, 130, 400, dark, light, pop(t, m[n])));
});
