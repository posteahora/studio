// Claude Code in a terminal: a request is typed, and the lines of the answer run out under it. For tools, automation, "in one
// command". Props: title (the folder), text (the request), items (2 to 4 lines of the answer).
import {app, typed, out, span, plain, list} from '../../app.js';

export const meta = {duration: 4.5, live: true, opens: true, person: true};
export const defaults = {title: 'my-videos', text: 'make a reel from clip.mp4', items: ['Read 58 s of talk', 'Found 3 strong moments', 'Drew 6 scenes', 'reel.mp4 is ready']};

export const mount = app(defaults, {beats: [.5, 1.8]}, {name: 'Claude Code', icon: 'code', tone: 'night', accent: '#D97757', h: 600, note: p => p.title}, (a, p) => {
  const items = list(p.items, 4, defaults.items).map(s => plain(s, 34)).filter(Boolean), M = {f: a.mono, w: 500};
  return (t, c) => {
    a.box(36, 128, 888, 98, 24, a.panel); a.text('>', 66, 177, 46, {...M, fill: a.accent}); const line = typed(plain(p.text, 44), t, .5, 1), w = a.text(line, 112, 177, 44, {...M, max: 780}); if (t < 1.7) a.caret(112 + w, 177, 48, t);
    items.forEach((item, i) => a.come(out(span(t, 1.75 + i * .32, .25)), () => { const y = 290 + i * 78, last = i === items.length - 1; if (last) a.icon('check', 78, y, 40, a.accent, {wide: 3}); else a.dot(78, y, 9, a.soft); a.text(item, 112, y, 44, {...M, w: last ? 700 : 450, fill: last ? a.accent : a.ink, max: 800}); }, 14));
  };
});
