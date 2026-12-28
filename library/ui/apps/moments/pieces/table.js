// A table is filled in cell by cell and the total counts up at its foot. For a budget, prices, an honest sum. Props: title, items (3 or
// 4 of {label, value}), unit ("$" goes in front, anything else behind), label (the word before the total), thousands.
import {app, out, span, glide, plain, list, object, number, figure} from '../../app.js';

const AT = [.5, .95, 1.4, 1.8];
export const meta = {duration: 4.5, live: true, opens: true, person: true};
export const defaults = {title: 'Opening a cafe', label: 'Total', unit: '$', items: [{label: 'Rent', value: 2400}, {label: 'Equipment', value: 8900}, {label: 'First stock', value: 1700}]};
const all = p => list(p.items, 4, defaults.items).map(object);

export const mount = app(defaults, {beats: [...AT, 2.4]}, {name: p => p.title, icon: 'table', tone: 'day', accent: '#1E9E62', h: p => 268 + all(p).length * 92}, (a, p) => {
  const items = all(p), sum = items.reduce((s, e) => s + number(e.value), 0), unit = plain(p.unit, 5), said = v => { const f = figure(v, p.thousands ?? ','); return ['$', '€', '£'].includes(unit) ? unit + f : f + (unit ? ` ${unit}` : ''); };
  return (t, c) => {
    items.forEach((e, i) => { const y = 170 + i * 92; a.rule(y - 46, 0, 960); a.box(590, y - 46, 3, 92, 0, a.edge); const q = out(span(t, AT[i], .3)); a.come(q, () => { a.text(plain(e.label, 24), 48, y, 48, {max: 520}); a.text(said(number(e.value)), 916, y, 50, {w: 600, al: 'right', max: 300}); }, 0); const now = t >= AT[i] && t < (AT[i + 1] ?? AT[i] + .45); if (now) a.box(592, y - 44, 366, 88, 6, null, a.accent); });
    const y = 170 + items.length * 92; a.box(0, y - 46, 960, 160, 0, a.see(a.accent, .12)); a.text(plain(p.label, 16), 48, y + 26, 56, {w: 650}); a.text(said(sum * glide(span(t, 2, .8))), 916, y + 26, 84, {w: 700, fill: a.accent, al: 'right', max: 560});
  };
});
