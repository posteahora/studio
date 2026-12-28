// Direct messages: a client writes the word, and the answer with the link comes back by itself. For automatic replies, sales in
// messages, a gift for a word. Props: name (the client), text (their word), title (your answer), note (what is behind the link), src.
import {app, out, span, land, plain} from '../../app.js';
import {photo} from '/library/_shared/samples.js';

export const meta = {duration: 4.5, live: true, opens: true, person: true};
export const defaults = {name: 'marta.studio', text: 'GUIDE', title: 'Here you are, Marta!', note: 'Guide: 7 hooks', src: photo('book')};

export const mount = app(defaults, {beats: [.4, 1.2, 1.9]}, {name: p => p.name, icon: 'send', tone: 'day', accent: '#6A3DE8', h: 610, note: 'now'}, (a, p) => {
  const show = a.show(p.src), word = plain(p.text, 22), answer = plain(p.title, 34);
  return (t, c) => {
    a.come(land(span(t, .4, .35)), () => { const w = a.width(word, 50) + 80; a.box(40, 134, w, 96, 46, a.panel); a.text(word, 80, 182, 50, {max: 700}); });
    if (t > .85 && t < 1.25) { a.box(780, 254, 140, 88, 44, a.see(a.accent, .14)); [0, 1, 2].forEach(i => a.dot(820 + i * 30, 298 - 7 * Math.max(0, Math.sin(t * 11 - i)), 9, a.accent)); }
    a.come(land(span(t, 1.25, .35)), () => { const w = Math.min(860, a.width(answer, 50) + 80); a.box(920 - w, 252, w, 96, 46, a.accent); a.text(answer, 960 - w, 300, 50, {fill: '#FFFFFF', max: w - 80}); });
    a.come(land(span(t, 1.85, .4)), () => { a.box(300, 368, 620, 196, 40, a.panel); a.pic(show, 318, 386, 160, 160, 28); a.text(plain(p.note, 22), 506, 432, 44, {w: 600, max: 390}); a.text(plain(p.label ?? 'Open', 12), 506, 500, 40, {w: 600, fill: a.accent, max: 300}); a.icon('next', 878, 500, 38, a.accent, {wide: 2.6}); });
  };
});
