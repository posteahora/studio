// A video to watch, small enough to talk over: its picture and length at the left, the title, the channel and the views beside it. For lists of
// videos, films, courses, episodes. Props: label (over it: "Watch next"), count ("2 of 5"), src (the picture, or a clip that plays), title,
// name (the channel), avatar, value (views as they should read), note (the length).
import {app, span, glide, plain} from '../../app.js';
import {photo, post} from '/library/_shared/samples.js';

export const meta = {duration: 4.5, live: true, opens: true, person: true};
export const defaults = {label: 'Watch next', count: '1 of 3', src: post('viral-reel.jpg'), title: 'How to make a reel with AI, step by step', name: 'PosteAhora', avatar: photo('desk'), value: '641K views', note: '18:19'};

export const mount = app(defaults, {beats: [.3]}, {name: p => p.label, note: p => p.count, icon: 'film', tone: 'day', accent: '#E8622C', h: 520}, (a, p) => {
  const film = a.show(p.src), face = p.avatar ? a.show(p.avatar) : null;
  return (t, c) => {
    a.come(a.laid(t, .1), () => { a.pic(film, 36, 132, 520, 292, 30, .5); const s = plain(p.note, 8); if (s) { const w = a.width(s, 36, 600) + 30; a.box(540 - w, 356, w, 52, 14, 'rgba(0,0,0,.78)'); a.text(s, 555 - w, 382, 36, {w: 600, fill: '#FFFFFF'}); } });
    const rows = a.rows(p.title, 48, 340, {w: 650, most: 4}), y0 = 278 - (rows.length - 1) * 29; rows.forEach((row, i) => a.come(a.laid(t, .2 + i * .07), () => a.text(row, 588, y0 + i * 58, 48, {w: 650, max: 344})));
    a.come(a.laid(t, .45), () => { let x = 40; if (face) { a.clip(36, 440, 56, 56, 28, () => a.pic(face, 36, 440, 56, 56, 0, .5)); x = 110; } a.text(plain(p.name, 26), x, 468, 38, {w: 600, max: 420}); a.text(plain(p.value, 28), 920, 468, 36, {fill: a.soft, al: 'right', max: 380}); });
    const go = glide(span(t, .3, 3)); a.box(36, 418, 520, 6, 3, a.edge); a.box(36, 418, 520 * (.06 + .3 * go), 6, 3, a.accent);
  };
});
