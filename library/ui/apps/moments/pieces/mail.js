// The mail: old letters lie grey, and the one that matters comes on top and is lit up. For a client's letter, an answer you waited for,
// a newsletter. Props: items (3 of {name, text}; the first is the new one), note (how many are unread).
import {app, out, span, land, plain, list, object} from '../../app.js';

export const meta = {duration: 4.5, live: true, opens: true, person: true};
export const defaults = {note: '1 new', items: [{name: 'Clara Ruiz', text: 'We choose you. When do we start?'}, {name: 'Bank', text: 'Statement for March'}, {name: 'Supplier', text: 'Prices from Monday'}]};
const TINT = ['#2F6BFF', '#8A8F98', '#A9ADB4'];

export const mount = app(defaults, {beats: [.4, 1.3]}, {name: 'Inbox', icon: 'mail', tone: 'day', accent: '#2F6BFF', h: 600, note: p => p.note}, (a, p) => {
  const items = list(p.items, 3, defaults.items).map(object);
  return (t, c) => { const push = out(span(t, 1.2, .4));
    items.forEach((e, i) => { const y = i ? 60 + i * 148 + push * 148 : 208, q = i ? out(span(t, .3 + i * .1, .35)) : land(span(t, 1.25, .45)); a.come(q, () => {
      if (!i) a.box(24, y - 72, 912, 144, 40, a.see(a.accent, .11)); a.dot(94, y, 46, TINT[i % 3]); a.text([...plain(e.name, 20)][0]?.toUpperCase() ?? '', 94, y, 46, {w: 650, fill: '#FFFFFF', al: 'center'}); a.text(plain(e.name, 24), 166, y - 30, 46, {w: i ? 550 : 700, max: 640}); a.text(plain(e.text, 40), 166, y + 28, 42, {fill: i ? a.soft : a.ink, max: 730}); if (!i) a.dot(894, y - 30, 13, a.accent); }, i ? 20 : -60); }); };
});
