// Notices drop onto the lock screen one after another: orders, payments, new followers. For "sales while I sleep", a day of work, a
// launch. Props: items (3 or 4 of {title, text, icon}: icon is one of bag, card, user, mail, calendar, heart, bell, star), note (the hour), times.
import {app, out, span, land, plain, list, object} from '../../app.js';

const AT = [.4, .95, 1.5, 2.05], KNOWN = ['bag', 'card', 'user', 'mail', 'calendar', 'heart', 'bell', 'star'], TINT = ['#1E9E62', '#2F6BFF', '#6A3DE8', '#D9822B'];
export const meta = {duration: 4.5, live: true, opens: true, person: true};
export const defaults = {note: '6:40', items: [{icon: 'bag', title: 'New order', text: '2 cakes for Saturday'}, {icon: 'card', title: 'Payment received', text: '$180 from Clara'}, {icon: 'user', title: '38 new followers', text: 'since last night'}]};
const all = p => list(p.items, 4, defaults.items).map(object);

export const mount = app(defaults, {beats: AT}, {name: p => p.title ?? 'This morning', icon: 'bell', tone: 'day', accent: '#17181A', h: p => 144 + all(p).length * 150, note: p => p.note}, (a, p) => {
  const items = all(p);
  // the newest one is on top and pushes the others down
  return (t, c) => items.forEach((e, i) => { const q = land(span(t, AT[i], .42)); if (q <= 0) return; const down = items.slice(i + 1).reduce((s, _, n) => s + out(span(t, AT[i + 1 + n], .4)), 0), y = 124 + down * 150; a.come(q, () => {
    a.box(28, y, 904, 136, 36, a.panel); a.box(50, y + 22, 92, 92, 26, TINT[i % 4]); a.icon(KNOWN.includes(e.icon) ? e.icon : 'bell', 96, y + 68, 52, '#FFFFFF', {wide: 2.2}); a.text(plain(e.title, 26), 170, y + 46, 48, {w: 650, max: 740}); a.text(plain(e.text, 36), 170, y + 98, 40, {fill: a.soft, max: 740}); }, -90); });
});
