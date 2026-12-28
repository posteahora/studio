// Three things in a row, from bad to great: each is hidden until it is named, and the best one is raised and lit. For comparing
// services, tools, places. Props: title, items (3 of {title, src, label, logo}; logo: true shows the picture whole on white), times (the
// second each one is shown).
import {app, span, glide, land, plain, list, object} from '../../app.js';
import {photo} from '/library/_shared/samples.js';

const AT = [.6, 1.3, 2], TINT = ['#8A8F98', '#D9822B', '#1E9E62'];
export const meta = {duration: 4.5, live: true, opens: true, person: true};
export const defaults = {title: 'Where to have breakfast', items: [{label: 'Bad', title: 'At the desk', src: photo('desk')}, {label: 'Good', title: 'At home', src: photo('breakfast')}, {label: 'Great', title: 'North Cafe', src: photo('cafe')}]};

export const mount = app(defaults, {beats: AT}, {name: p => p.title, icon: 'chart', tone: 'day', accent: '#17181A', h: 620, big: true}, (a, p) => {
  const items = list(p.items, 3, defaults.items).map(object), shows = items.map(e => a.show(e.src));
  return (t, c) => items.forEach((e, i) => { const q = glide(span(t, AT[i], .4)), best = i === items.length - 1, up = best ? 34 * land(span(t, AT[i] + .2, .4)) : 0, x = 36 + i * 302, y = 190 - up; a.come(a.laid(t, .2 + i * .08, .35), () => {
    a.box(x, y, 284, 390, 40, best && q > .5 ? a.see(TINT[2], .16) : a.panel); a.clip(x + 14, y + 14, 256, 226, 30, () => { c.filter = q < 1 ? `blur(${(1 - q) * 26}px)` : 'none'; a.thing(shows[i], e, x + 14, y + 14, 256, 226); c.filter = 'none'; });
    if (q > 0) { c.save(); c.globalAlpha *= q; a.text(plain(e.title, 16), x + 142, y + 284, 42, {w: 650, al: 'center', max: 256}); const s = plain(e.label, 8), w = Math.min(250, a.width(s, 40, 650) + 52); a.box(x + 142 - w / 2, y + 318, w, 58, 29, TINT[i % 3]); a.text(s, x + 142, y + 347, 40, {w: 650, fill: '#FFFFFF', al: 'center', max: 220}); c.restore(); } }); });
});
