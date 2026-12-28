// A note is written line by line, and what matters gets a stroke of marker. For a plan, ideas, things to remember. Props: title,
// items (up to 4 lines), mark (which line gets the marker, from 1), times (the second of each line).
import {app, typed, out, span, glide, plain, list, number} from '../../app.js';

const AT = [.7, 1.25, 1.8, 2.25];
export const meta = {duration: 4.5, live: true, opens: true, person: true};
export const defaults = {title: 'What to film this week', items: ['The mistake I made in May', 'Prices, honestly', 'A day with the team'], mark: 2};

export const mount = app(defaults, {beats: AT}, {name: 'Notes', icon: 'note', tone: 'day', accent: '#F2B72E', h: 600, note: 'today'}, (a, p) => {
  const items = list(p.items, 4, defaults.items).map(s => plain(s, 34)).filter(Boolean), step = items.length > 3 ? 82 : 96;
  return (t, c) => { a.text(typed(plain(p.title, 30), t, .3, .4), 48, 180, 64, {w: 700});
    items.forEach((item, i) => { const y = 284 + i * step, line = typed(item, t, AT[i], .45); if (t < AT[i]) return; if (i + 1 === Math.round(number(p.mark))) a.box(92, y - 34, (Math.min(820, a.width(item, 50)) + 24) * glide(span(t, 2.7, .4)), 70, 14, a.see(a.accent, .55)); a.dot(66, y, 9, a.accent); const w = a.text(line, 104, y, 50, {max: 810}); if (line.length < item.length) a.caret(104 + w, y, 52, 0); }); };
});
