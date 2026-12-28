// An account: the sum counts up and the payments come in under it. For income, savings, "first month in numbers". Props: title (over the
// sum), value, unit ("$" goes in front), items (2 of {title, value}), thousands.
import {app, out, span, glide, land, plain, list, object, number, figure} from '../../app.js';

export const meta = {duration: 4.5, live: true, opens: true, person: true};
export const defaults = {title: 'This month', value: 8460, unit: '$', items: [{title: 'Kitchen, Clara', value: 2900}, {title: 'Course, 12 places', value: 1080}]};

export const mount = app(defaults, {beats: [.4, 1.2, 1.9]}, {name: 'Account', icon: 'card', tone: 'night', accent: '#C9E265', h: 610, note: p => p.title}, (a, p) => {
  const items = list(p.items, 2, defaults.items).map(object), unit = plain(p.unit, 5), said = v => { const f = figure(v, p.thousands ?? ','); return ['$', '€', '£'].includes(unit) ? unit + f : f + (unit ? ` ${unit}` : ''); }, whole = number(p.value), parts = items.map(e => number(e.value)), before = Math.max(0, whole - parts.reduce((x, y) => x + y, 0));
  return (t, c) => {
    const now = before * glide(span(t, .3, .7)) + parts.reduce((s, v, i) => s + v * glide(span(t, 1.2 + i * .7, .5)), 0); a.text(said(now), 48, 212, 150, {w: 650, max: 864});
    items.forEach((e, i) => a.come(land(span(t, 1.15 + i * .7, .4)), () => { const y = 390 + i * 150; a.box(28, y - 66, 904, 132, 38, a.panel); a.dot(100, y, 40, a.accent); a.icon('down', 100, y, 40, '#17181A', {wide: 2.8}); a.text(plain(e.title, 24), 170, y, 48, {max: 480}); a.text(`+${said(parts[i])}`, 896, y, 54, {w: 650, fill: a.accent, al: 'right', max: 300}); }));
  };
});
