// Hours to choose from: the taken ones go grey, one is pressed, and the visit is booked. For services: a barber, a doctor, a lesson.
// Props: title (what for), items (up to 6 hours), taken (how many of the first are full), value (the number of the one chosen, from 1), text (what it says then).
import {app, out, span, glide, land, plain, list, number} from '../../app.js';

export const meta = {duration: 4.5, live: true, opens: true, person: true};
export const defaults = {title: 'Friday, 20 March', items: ['9:00', '10:30', '12:00', '14:00', '16:30', '18:00'], taken: 3, value: 5, text: 'See you at 16:30'};

export const mount = app(defaults, {beats: [.4, 1.9, 2.5]}, {name: 'Booking', icon: 'clock', tone: 'day', accent: '#E8622C', h: 640, note: p => p.title}, (a, p) => {
  const items = list(p.items, 6, defaults.items).map(s => plain(s, 8)), mine = Math.round(number(p.value)) - 1, taken = Math.round(number(p.taken));
  return (t, c) => {
    items.forEach((s, i) => a.come(out(span(t, .3 + i * .06, .35)), () => { const x = 40 + i % 3 * 300, y = 140 + Math.floor(i / 3) * 152, full = i < taken && i !== mine ? glide(span(t, .8 + i * .22, .25)) : 0, on = i === mine ? out(span(t, 1.95, .25)) : 0, e = i === mine ? 1 - .06 * Math.sin(span(t, 1.85, .3) * Math.PI) : 1; c.save(); c.translate(x + 140, y + 64); c.scale(e, e); a.box(-140, -64, 280, 128, 36, on ? a.accent : full ? a.panel : a.bg, on || full > .5 ? null : a.edge); a.text(s, 0, 0, 54, {w: 600, fill: on ? '#FFFFFF' : full > .5 ? '#B4B6BA' : a.ink, al: 'center'}); if (full) a.line([[-60, 2], [-60 + 120 * full, 2]], '#B4B6BA', 5); c.restore(); }));
    a.come(land(span(t, 2.5, .4)), () => { const y = 140 + Math.ceil(items.length / 3) * 152 + 8; a.box(40, y, 880, 148, 40, a.see(a.accent, .13)); a.dot(112, y + 74, 38, a.accent); a.icon('check', 112, y + 74, 46, '#FFFFFF', {wide: 3}); a.text(plain(p.text, 28), 182, y + 74, 56, {w: 650, max: 710}); });
  };
});
