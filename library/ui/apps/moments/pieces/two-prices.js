// Two things side by side with their prices: both are hidden until they are named, then the dear one is crossed out and the free one is
// lit. For "this costs 20, but this is free", swaps, savings. Props: title, items (2 of {title, value, src or pictures, label, logo}; logo:
// true shows the picture whole on white, `pictures` are two that are used together), times (the second each one is shown).
import {app, span, glide, land, plain, list, object} from '../../app.js';
import {photo} from '/library/_shared/samples.js';

const AT = [.6, 1.7], TINT = ['#D9822B', '#1E9E62'];
export const meta = {duration: 4.5, live: true, opens: true, person: true};
export const defaults = {title: 'The same evening', items: [{title: 'Restaurant', value: '$90', label: 'Paid', src: photo('cafe')}, {title: 'At home', value: '$12', label: 'Yours', src: photo('dining')}]};

export const mount = app(defaults, {beats: AT}, {name: p => p.title, icon: 'card', tone: 'day', accent: '#17181A', h: 620, big: true}, (a, p) => {
  const items = list(p.items, 2, defaults.items).map(object).map(e => ({...e, srcs: (Array.isArray(e.pictures) ? e.pictures : [e.src]).slice(0, 2)})), shows = items.map(e => e.srcs.map(src => a.show(src)));
  return (t, c) => items.forEach((e, i) => { const q = glide(span(t, AT[i], .4)), x = 36 + i * 454, y = 136, both = e.srcs.length > 1, cross = i ? 0 : glide(span(t, AT[1] + .1, .35)); a.come(a.laid(t, .15 + i * .1), () => {
    a.box(x, y, 434, 452, 44, i && q > .5 ? a.see(TINT[1], .16) : a.panel); a.clip(x + 16, y + 16, 402, 230, 32, () => { c.filter = q < 1 ? `blur(${(1 - q) * 26}px)` : 'none'; e.srcs.forEach((src, k) => a.thing(shows[i][k], {...e, src}, x + 16 + k * 206, y + 16, both ? 196 : 402, 230)); c.filter = 'none'; });
    if (q > 0) { c.save(); c.globalAlpha *= q * (1 - .45 * cross); a.text(plain(e.title, 26), x + 217, y + 292, 44, {w: 600, al: 'center', max: 390}); const s = plain(e.value, 10), w = a.text(s, x + 217, y + 380, 92 + 8 * i * land(q), {w: 700, al: 'center', max: 390, fill: i ? TINT[1] : a.ink}); c.restore(); if (cross > 0) a.line([[x + 217 - w / 2 - 14, y + 384], [x + 217 - w / 2 - 14 + (w + 28) * cross, y + 384]], a.ink, 9);
      const label = plain(e.label, 10); if (label) { c.save(); c.globalAlpha *= q; const long = a.width(label, 38, 650) + 44; a.box(x + 30, y + 30, long, 56, 28, TINT[i]); a.text(label, x + 30 + long / 2, y + 58, 38, {w: 650, al: 'center', fill: '#FFFFFF'}); c.restore(); } } }); });
});
