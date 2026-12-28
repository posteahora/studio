// A chat with an assistant: a question goes up and the answer is written out in points. For advice from AI, a prompt and what it gives.
// Props: name (the assistant), text (the question), title (the first line of the answer), items (2 or 3 points).
import {app, typed, out, span, plain, list} from '../../app.js';

export const meta = {duration: 4.5, live: true, opens: true, person: true};
export const defaults = {name: 'ChatGPT', text: 'Give me 3 hooks for a bakery', title: 'Try these:', items: ['The bread nobody orders twice', 'Why we open at 4 a.m.', 'One thing about flour']};

export const mount = app(defaults, {beats: [.3, 1]}, {name: p => p.name, icon: 'chat', tone: 'day', accent: '#17181A', h: 600}, (a, p) => {
  const items = list(p.items, 3, defaults.items).map(s => plain(s, 36)).filter(Boolean), ask = plain(p.text, 38);
  return (t, c) => {
    a.come(out(span(t, .3, .3)), () => { const w = Math.min(840, a.width(ask, 46) + 72); a.box(920 - w, 132, w, 92, 44, a.panel); a.text(ask, 920 - w + 36, 178, 46, {max: w - 72}); });
    if (t > .7 && t < 1.05) a.dot(64, 292, 13 + 4 * Math.sin(t * 16), a.ink); a.text(typed(plain(p.title, 36), t, 1.05, .3), 48, 292, 48, {w: 600});
    items.forEach((item, i) => { const at = 1.35 + i * .5; if (t < at) return; a.text(`${i + 1}.`, 48, 372 + i * 78, 48, {w: 600, fill: a.soft}); a.text(typed(item, t, at, .42), 108, 372 + i * 78, 48, {max: 810}); });
  };
});
