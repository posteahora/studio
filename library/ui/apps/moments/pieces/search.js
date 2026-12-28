// A search is typed, and the answers drop out under it, yours lit up first. For questions people ask, being found, a topic's demand.
// Props: text (the question), items (3 answers; the first is yours).
import {app, typed, out, span, plain, list} from '../../app.js';

export const meta = {duration: 4.5, live: true, opens: true, person: true};
export const defaults = {text: 'how much is a new kitchen', items: ['Your answer: from $2,900', 'How to measure a kitchen', 'Mistakes with a budget']};

export const mount = app(defaults, {beats: [.4, 1.7]}, {name: 'Search', icon: 'search', tone: 'day', accent: '#2F6BFF', h: 590}, (a, p) => {
  const items = list(p.items, 3, defaults.items).map(s => plain(s, 36)).filter(Boolean);
  return (t, c) => {
    a.box(36, 128, 888, 108, 54, a.bg, a.edge); a.icon('search', 92, 182, 44, a.soft); const w = a.text(typed(plain(p.text, 36), t, .45, 1.1), 138, 182, 50, {max: 740}); if (t < 1.7) a.caret(138 + w, 182, 52, t);
    items.forEach((item, i) => a.come(out(span(t, 1.65 + i * .18, .35)), () => { const y = 308 + i * 96; if (!i) a.box(36, y - 46, 888, 92, 30, a.see(a.accent, .11)); a.icon(i ? 'clock' : 'check', 92, y, 42, i ? a.soft : a.accent, {wide: i ? 2 : 3}); a.text(item, 138, y, 48, {w: i ? 480 : 700, fill: i ? a.ink : a.accent, max: 750}); }));
  };
});
