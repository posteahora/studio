// Claude at work: the steps of the job come up one by one, turn while they run and get a tick. For "what it does for me", a process.
// Props: title, items (3 or 4 steps), times (the second each one is done).
import {app, out, span, plain, list, PI} from '../../app.js';

const AT = [1, 1.6, 2.2, 2.7];
export const meta = {duration: 4.5, live: true, opens: true, person: true};
export const defaults = {title: 'Editing your video', items: ['Listened to every word', 'Cut 14 pauses', 'Added captions', 'Set the music']};
const steps = p => list(p.items, 4, defaults.items).map(s => plain(s, 30)).filter(Boolean);

export const mount = app(defaults, {beats: AT}, {name: 'Claude', icon: 'spark', tone: 'night', accent: '#D97757', h: p => 262 + steps(p).length * 92}, (a, p) => {
  const items = steps(p);
  return (t, c) => {
    const done = items.filter((_, i) => t >= AT[i]).length; a.come(out(span(t, .3, .35)), () => { a.spark(76, 172, 32, done < items.length ? t * 2.6 : 0); a.text(plain(p.title, 30), 132, 172, 58, {w: 400, f: a.serif, max: 780}); });
    items.forEach((item, i) => a.come(out(span(t, .45 + i * .1, .35)), () => { const y = 276 + i * 92, on = t >= AT[i], now = i === done, q = out(span(t, AT[i], .25)); if (now) a.box(28, y - 44, 904, 88, 28, a.panel);
      if (on) { a.dot(76, y, 25 * q, a.accent); a.icon('check', 76, y, 30, '#FFFFFF', {wide: 3}); } else { c.lineWidth = 5; c.strokeStyle = a.edge; c.beginPath(); c.arc(76, y, 22, 0, 2 * PI); c.stroke(); if (now) { c.strokeStyle = a.accent; c.lineCap = 'round'; c.beginPath(); c.arc(76, y, 22, t * 6, t * 6 + 1.7); c.stroke(); } } a.text(item, 132, y, 48, {w: 500, fill: on || now ? a.ink : a.soft, max: 780}); }));
  };
});
