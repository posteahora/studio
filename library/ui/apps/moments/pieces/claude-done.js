// Claude hands over the work: an answer and the finished video in it, playing. For "and here it is", the result after a request.
// Props: text (the request), title (the answer), name (the file), note (its length or size).
import {app, out, span, plain, typed} from '../../app.js';

export const meta = {duration: 4.5, live: true, opens: true};
export const defaults = {text: 'Make a reel out of this', title: 'Done. The first line is now the strongest one.', name: 'reel.mp4', note: '0:32'};

export const mount = app(defaults, {beats: [.3, 1]}, {name: 'Claude', icon: 'spark', tone: 'night', accent: '#D97757', full: true}, (a, p) => {
  const ask = plain(p.text, 34), rows = a.rows(p.title, 52, 860, {w: 400, f: a.serif, most: 2});
  return (t, c) => {
    a.come(out(span(t, .3, .3)), () => { const w = Math.min(820, a.width(ask, 46, 450) + 72); a.box(920 - w, 138, w, 92, 34, a.panel); a.text(ask, 920 - w + 36, 184, 46, {w: 450, max: w - 72}); });
    let n = 0; rows.forEach((row, i) => { const q = span(t, .7 + i * .35, .4); if (q > 0) a.text(typed(row, q, 0, 1), 48, 296 + i * 66, 52, {w: 400, f: a.serif}); n = i; });
    const y = 350 + n * 66; a.come(out(span(t, 1.2, .4)), () => { const h = 1190 - y; a.box(40, y, 880, h, 36, a.panel); a.wide(56, y + 16, 848, h - 132, 26); a.icon('film', 92, y + h - 58, 48, a.accent); a.text(plain(p.name, 24), 136, y + h - 58, 44, {w: 600, max: 480}); a.text(plain(p.note, 10), 800, y + h - 58, 40, {fill: a.soft, al: 'right'}); a.icon('get', 862, y + h - 58, 46); });
  };
});
