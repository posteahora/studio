// A video on a video site: the shot is the picture with its length, the title under it, and the views go up. For "watch the long one",
// recommending a video. Props: title, name (the channel), value (views), label ("views"), note (the length).
import {app, out, span, glide, plain, number, figure} from '../../app.js';

export const meta = {duration: 4.5, live: true, opens: true};
export const defaults = {title: 'I rebuilt this kitchen in ten days for the price of a sofa', name: 'Your channel', value: 1240000, label: 'views', note: '12:04', text: 'Subscribe', after: 'Subscribed'};

export const mount = app(defaults, {beats: [.4, 2.4]}, {name: 'Video', icon: 'film', tone: 'day', accent: '#E8622C', full: true}, (a, p) => (t, c) => {
  a.wide(0, 128, 960, 640); const go = span(t, .4, 3.4); a.box(0, 756, 960, 12, 0, a.edge); a.box(0, 756, 960 * (.18 + go * .3), 12, 0, a.accent); a.dot(960 * (.18 + go * .3), 762, 16, a.accent); const w = a.width(plain(p.note, 8), 40, 600) + 36; a.box(924 - w, 664, w, 64, 18, 'rgba(0,0,0,.78)'); a.text(plain(p.note, 8), 942 - w, 696, 40, {w: 600, fill: '#FFFFFF'});
  const rows = a.rows(p.title, 58, 870, {w: 650, most: 2}); rows.forEach((row, i) => a.come(out(span(t, .5 + i * .12, .35)), () => a.text(row, 44, 834 + i * 72, 58, {w: 650}))); const y = 834 + rows.length * 72;
  a.come(out(span(t, .8, .35)), () => a.text(`${figure(number(p.value) * glide(span(t, .8, 1.5)), p.thousands ?? ',')} ${plain(p.label, 14)}`, 44, y + 6, 46, {fill: a.soft}));
  a.come(out(span(t, 1, .35)), () => { const Y = Math.max(y + 124, 1100); a.face(92, Y, 52); a.text(plain(p.name, 20), 166, Y, 46, {w: 600, max: 380}); const on = t > 2.55; a.button(plain(on ? p.after : p.text, 14), 590, Y - 48, 330, 96, {fill: on ? a.panel : a.ink, ink: on ? a.ink : a.bg, press: span(t, 2.4, .3), z: 42}); });
});
