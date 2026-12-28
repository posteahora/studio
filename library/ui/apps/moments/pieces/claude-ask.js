// Claude's window: the greeting, a request typed letter by letter, the button, and the spark goes to work. For "I just ask", a prompt
// worth copying. Props: title (the greeting), text (the request, up to 80 letters), note (what Claude says while it works).
import {app, typed, out, span, plain, clamp, glide} from '../../app.js';

export const meta = {duration: 4.5, live: true, opens: true, person: true};
export const defaults = {title: 'Good morning', text: 'Cut the pauses and add captions to my video', note: 'Working on it…'};

export const mount = app(defaults, {beats: [.5, 2.2]}, {name: 'Claude', icon: 'spark', tone: 'night', accent: '#D97757', h: 600}, (a, p) => {
  const said = plain(p.text, 80);
  return (t, c) => {
    const sent = out(span(t, 2.3, .35));
    a.come(out(span(t, .3, .4)) * (1 - sent), () => { const w = a.width(plain(p.title, 26), 66, 400, a.serif); a.spark(480 - w / 2 - 18, 206, 32, t * .8); a.text(plain(p.title, 26), 480 - w / 2 + 34, 206, 66, {w: 400, f: a.serif, max: 760}); });
    const rows = a.rows(typed(said, t, .6, 1.4), 50, 800, {w: 450, most: 3}), all = a.rows(said, 50, 800, {w: 450, most: 3});
    a.come(1 - sent, () => { a.box(40, 300, 880, 260, 40, a.panel, a.edge); rows.forEach((row, i) => a.text(row, 78, 352 + i * 62, 50, {w: 450, max: 800})); if (t > .45) a.caret(78 + a.width(rows.at(-1), 50, 450), 352 + (rows.length - 1) * 62, 50, t); a.icon('plus', 90, 512, 40, a.soft); const press = Math.sin(clamp((t - 2.1) / .25) * Math.PI); a.dot(868, 508, 38 * (1 - .12 * press), a.accent); a.icon('up', 868, 508, 40, '#FFFFFF', {wide: 2.6}); }, 0);
    a.come(sent, () => { const high = all.length * 62 + 40, w = Math.max(...all.map(row => a.width(row, 50, 450))) + 76; a.box(920 - w, 146, w, high, 36, a.panel); all.forEach((row, i) => a.text(row, 920 - w + 38, 146 + 51 + i * 62, 50, {w: 450, max: 820})); a.spark(84, 146 + high + 84, 40, t * 2.6); a.text(plain(p.note, 30), 148, 146 + high + 84, 58, {w: 400, f: a.serif, max: 760}); });
  };
});
