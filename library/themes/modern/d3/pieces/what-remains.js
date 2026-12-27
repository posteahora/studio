import {clamp, dark, fade, grey, light, line, main, mute, num, object, place, rect, snap, span, words} from '../../objects.js';
import {entries, figure, LEFT, page, title} from '../../charts.js';

// A tall column, and each cost bites its part off it until only what is left stands, in the main colour. For taxes, fees,
// where the money of a business goes. Props: title, start ({label, value}), items (one to four {label, value} taken off), left
// (the name of what remains; the figure is worked out), prefix, suffix, thousands. times: start, each cost, what is left.
export const meta = {duration: 5, live: true, opens: true};
export const defaults = {title: 'Out of every $100', start: {label: 'Income', value: 100}, items: [{label: 'Rent', value: 30}, {label: 'Salaries', value: 35}, {label: 'Taxes', value: 15}], left: 'Left'};
const at = p => Array.from({length: entries(p.items, 4).length + 2}, (_, i) => .45 + i * .36);

export const mount = object('screen', at, (t, props, m) => {
  const [first = {label: '', value: 0}] = entries(props.start, 1), costs = entries(props.items, 4), base = 1340, k = 700 / Math.max(1e-9, first.value), n = costs.length + 2, step = 790 / n, w = step - 22;
  let level = first.value; const steps = [{...first, top: first.value, low: 0}, ...costs.map(d => { const top = level; level = Math.max(0, level - d.value); return {...d, top, low: level, cost: true}; })];
  steps.push({label: props.left ?? '', value: level, top: level, low: 0, last: true});
  const draw = (d, i) => {
    const q = snap(span(t, m[i], .4)), x = LEFT + i * step, top = base - d.top * k, low = base - d.low * k; if (q <= 0) return '';
    const fill = d.last ? main : d.cost ? grey : light, body = d.cost ? rect(x, top, w, (low - top) * q, fill) + rect(x, top, w, 8, mute) : rect(x, low - (low - top) * q, w, (low - top) * q, fill);
    const link = i && !d.last ? line(`M${x - 22} ${top}H${x}`, mute, 5) : '', y = d.cost ? Math.min(low + 74, base - 14) : top - 18;
    return body + fade(q, link + words(figure(d.cost ? -d.value : d.value * clamp(q), props), x + w / 2, y, d.last ? 130 : 78, w + 16, d.last ? main : d.cost ? mute : light, 'middle') + place(x + w / 2, base + 64 + (i % 2) * 62, 0, 1, words(d.label, 0, 0, 52, step * 1.5, d.last ? main : mute, 'middle')));
  };
  return page(t, dark, title(t, props.title, light, 120) + steps.map(draw).join('') + rect(LEFT - 16, base, 820, 8, mute));
});
