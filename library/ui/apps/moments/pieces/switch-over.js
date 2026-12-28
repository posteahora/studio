// Two plans side by side: the dear one is crossed out, and the choice slides over to yours. For "instead of", a free tool, a better
// offer. Props: title, items (2 of {title, value, note}).
import {app, out, span, glide, land, plain, list, object, mix} from '../../app.js';

export const meta = {duration: 4.5, live: true, opens: true, person: true};
export const defaults = {title: 'What I pay for editing', items: [{title: 'An editor', value: '$600', note: 'a month, three days a video'}, {title: 'Studio', value: '$0', note: 'the same evening'}]};

export const mount = app(defaults, {beats: [.4, 1.5]}, {name: p => p.title, icon: 'card', tone: 'day', accent: '#6A3DE8', h: 600}, (a, p) => {
  const items = list(p.items, 2, defaults.items).map(object);
  return (t, c) => { const q = glide(span(t, 1.6, .5)), y0 = 136; a.box(28, y0 + mix(0, 222, q), 904, 206, 44, a.see(a.accent, .1)); a.box(28, y0 + mix(0, 222, q), 904, 206, 44, null, a.accent);
    items.forEach((e, i) => a.come(out(span(t, .3 + i * .15, .35)), () => { const y = y0 + 103 + i * 222, on = i ? q : 1 - q; c.save(); if (!i) c.globalAlpha *= 1 - .5 * q; a.dot(94, y, 30, on > .5 ? a.accent : a.edge); a.dot(94, y, on > .5 ? 12 : 23, a.bg); a.text(plain(e.title, 20), 156, y - 30, 56, {w: 650, max: 460}); a.text(plain(e.note, 30), 156, y + 36, 40, {fill: a.soft, max: 420}); const w = Math.min(270, a.width(plain(e.value, 8), 96, 700)); a.text(plain(e.value, 8), 892, y, 96, {w: 700, al: 'right', max: 270, fill: i && q > .5 ? a.accent : a.ink}); if (!i && q > 0) a.line([[892 - w - 10, y + 4], [892 - w - 10 + (w + 20) * q, y + 4]], a.ink, 9); c.restore(); })); };
});
