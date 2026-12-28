import {dark, fade, grey, land, light, main, mute, object, rect, span, words} from '../../objects.js';
import {column, entries, largest, LEFT, page, pop, shown, tag, title} from '../../charts.js';

// Columns rise one by one; on the last one the others step back and it goes past them in the main colour. For sales, clients
// or followers over time. Props: title, items (two to six {label, value, show}), note (the result on a plate), prefix, suffix,
// thousands. times: when each column rises, then the note.
export const meta = {duration: 4.5, live: true, opens: true};
export const defaults = {title: 'Clients a month', items: [{label: 'JAN', value: 12}, {label: 'FEB', value: 18}, {label: 'MAR', value: 15}, {label: 'APR', value: 27}, {label: 'MAY', value: 34}, {label: 'JUN', value: 118}], note: '×3.5 in a month'};
const at = p => { const n = Math.max(1, entries(p.items, 6).length); return [...Array.from({length: n}, (_, i) => .5 + i * .17 + (i === n - 1 ? .4 : 0)), .5 + n * .17 + .85]; };

export const mount = object('screen', at, (t, props, m) => {
  const items = entries(props.items, 6), n = items.length, step = (790 - 150) / Math.max(1, n - 1), crowded = n > 1 && largest(items.slice(0, -1)) > largest(items) * .7, k = (crowded ? 600 : 755) / largest(items), base = 1400, last = m[n - 1], back = span(t, last, .3);
  const draw = (d, i) => {
    const hot = i === n - 1, x = LEFT + 4 + i * step, w = hot ? 130 : Math.min(step - 20, 220), q = hot ? land(span(t, m[i], .75)) : land(span(t, m[i], .45)), top = base - Math.max(d.value * k, 6) * q;
    const label = fade(span(t, m[i], .2), words(d.label, x + w / 2, base + 64, 50, w + 14, hot ? main : mute, 'middle'));
    if (q <= 0) return label;
    return label + column(x, w, top, base, hot ? main : light) + (hot ? '' : fade(back * .72, column(x, w, top, base, dark))) + words(shown(d, props, q), x + w / 2, top - (hot ? 18 : 14), hot ? 150 : 66, hot ? 190 : w + 14, hot ? main : back > .5 ? mute : light, 'middle');
  };
  return page(t, dark, title(t, props.title) + items.map(draw).join('') + rect(LEFT - 16, base, 810, 8, mute) + tag(405, crowded ? 580 : 680, props.note, 84, 520, light, dark, pop(t, m[n])));
});
