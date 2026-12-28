// The numbers of one video: the shot stands small at the left, its views count up and the curve climbs. For results, cases, "this one
// took off". Props: value (views), title (over the figure), items (3 of {label, value}).
import {app, out, span, glide, plain, list, object, number, figure} from '../../app.js';

export const meta = {duration: 4.5, live: true, opens: true};
export const defaults = {title: 'Views', value: 212480, items: [{label: 'Saves', value: 9312}, {label: 'Shares', value: 4077}, {label: 'New followers', value: 1860}]};
const UP = [.02, .03, .05, .06, .1, .13, .2, .34, .52, .71, .86, .95, 1];

export const mount = app(defaults, {beats: [.4, 1.2]}, {name: 'Insights', icon: 'chart', tone: 'day', accent: '#6A3DE8', full: true, note: p => plain(p.note ?? '30 days', 14)}, (a, p) => {
  const items = list(p.items, 3, defaults.items).map(object), said = v => figure(v, p.thousands ?? ',');
  return (t, c) => {
    a.shot(40, 140, 300, 440, 32); const q = glide(span(t, .5, 1.7)); a.text(plain(p.title, 16), 384, 190, 46, {fill: a.soft}); a.text(said(number(p.value) * q), 384, 282, 126, {w: 700, max: 536});
    const x0 = 384, x1 = 916, y0 = 566, high = 190, at = q * (UP.length - 1), points = UP.slice(0, Math.floor(at) + 1).map((v, i) => [x0 + (x1 - x0) * i / (UP.length - 1), y0 - v * high]), i = Math.floor(at), v = UP[i] + ((UP[i + 1] ?? UP[i]) - UP[i]) * (at - i); points.push([x0 + (x1 - x0) * q, y0 - v * high]);
    c.beginPath(); c.moveTo(x0, y0); points.forEach(e => c.lineTo(...e)); c.lineTo(points.at(-1)[0], y0); c.closePath(); c.fillStyle = a.see(a.accent, .13); c.fill(); a.line(points, a.accent, 9); a.dot(...points.at(-1), 15, a.accent);
    items.forEach((e, n) => a.come(out(span(t, 1 + n * .22, .35)), () => { const y = 690 + n * 172; a.box(40, y - 68, 880, 148, 36, a.panel); a.dot(114, y + 6, 40, a.see(a.accent, .14)); a.icon(['save', 'send', 'user'][n], 114, y + 6, 42, a.accent, {wide: 2.3}); a.text(plain(e.label, 20), 184, y + 6, 48, {max: 420}); a.text(said(number(e.value) * glide(span(t, 1.1 + n * .22, 1))), 884, y + 6, 64, {w: 700, al: 'right', max: 320}); }));
  };
});
