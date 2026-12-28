import {circle, dark, fade, grey, io, land, light, line, list, main, object, place, snap, span, words} from '../../objects.js';
import {LEFT, page, title} from '../../charts.js';

// The picture travels along a slanted line from year to year, one stop at a time, the last one in the main colour. For the
// history of a company, a career, a change. Props: title, items (two to five {when, what}). times: when each stop is reached.
export const meta = {duration: 5, live: true, opens: true};
export const defaults = {title: 'How we got here', items: [{when: '2021', what: 'First client'}, {when: '2023', what: 'A team of 5'}, {when: '2025', what: '300 clients'}]};
const at = p => Array.from({length: Math.max(1, list(p.items, 5).length)}, (_, i) => .45 + i * .95);

export const mount = object('screen', at, (t, props, m) => {
  const items = list(props.items, 5), y = x => 1120 - .13 * x, gone = m.slice(1).reduce((s, v) => s + io(span(t, v, .5)), 0), off = gone * 900;
  const stop = (d, i) => {
    const x = 330 + i * 900, k = land(span(t, m[i] + (i ? .3 : 0), .4)); if (k <= 0) return '';
    return place(x, y(x), 0, k, circle(0, 0, 44, main) + circle(0, 0, 18, dark)) + fade(k, words(d?.when, x - 244, y(x) - 130, 300, 780, i === items.length - 1 ? main : light) + words(d?.what, x - 240, y(x) + 190, 100, 780, light));
  };
  return page(t, dark, title(t, props.title, light, 120) + place(-off, .13 * off, 0, 1, line(`M-500 ${y(-500)}L6000 ${y(6000)}`, grey, 18) + line(`M-500 ${y(-500)}L${330 + off} ${y(330 + off)}`, main, 18) + items.map(stop).join('')));
});
