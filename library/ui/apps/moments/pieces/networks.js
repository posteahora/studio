// One video goes out to every network: they stand in a grid and are ticked off one after another. For publishing, "one video, five
// places". Props: title, items (up to 6 names of networks), text (what it says at the end).
import {app, out, span, land, plain, list, range} from '../../app.js';

export const meta = {duration: 4.5, live: true, opens: true, person: true};
export const defaults = {title: 'Publishing', items: ['Instagram', 'TikTok', 'YouTube', 'Facebook', 'LinkedIn', 'Threads'], text: 'Out everywhere at 19:00'};
const TINT = ['#E1306C', '#17181A', '#E8622C', '#2F6BFF', '#1F5FA8', '#17181A'];

export const mount = app(defaults, {beats: [.6, 2.6]}, {name: p => p.title, icon: 'send', tone: 'day', accent: '#6A3DE8', h: 620}, (a, p) => {
  const items = list(p.items, 6, defaults.items).map(s => plain(s, 12)).filter(Boolean);
  return (t, c) => {
    items.forEach((s, i) => a.come(out(span(t, .25 + i * .05, .35)), () => { const x = 36 + i % 2 * 452, y = 130 + Math.floor(i / 2) * 116, q = land(span(t, .7 + i * .28, .3)); a.box(x, y, 436, 100, 32, a.panel); a.dot(x + 54, y + 50, 28, TINT[i % 6]); a.text(s[0].toUpperCase(), x + 54, y + 50, 34, {w: 700, fill: '#FFFFFF', al: 'center'}); a.text(s, x + 98, y + 50, 44, {w: 550, max: 250}); if (q > 0) { a.dot(x + 392, y + 50, 25 * q, '#1E9E62'); a.icon('check', x + 392, y + 50, 32 * q, '#FFFFFF', {wide: 3}); } }));
    const y = 130 + Math.ceil(items.length / 2) * 116 + 62; a.come(out(span(t, 2.6, .35)), () => a.text(plain(p.text, 34), 480, y, 50, {w: 650, al: 'center', fill: a.accent}));
  };
});
