// A command is typed under a picture and sent, and the picture goes to work: dots run over it until the result cuts in. For lists
// of commands and prompts for pictures. Props: name (the assistant), text (the command), src (the picture that is sent along;
// without it the speaker's own shot), title (what it says while it works), typeTo (the second the typing ends), times (typing
// starts, the command is sent).
import {app, span, plain, glide, typed, range, PLACES} from '../../app.js';

const BEATS = [.5, 1.6];
export const meta = {duration: 4.5, live: true, opens: true};
export const defaults = {name: 'ChatGPT', text: '/poster', src: PLACES[5], title: 'Drawing it'};

export const mount = app(defaults, {beats: BEATS}, {name: p => p.name, icon: 'chat', tone: 'day', accent: '#17181A', full: true}, (a, p) => {
  const show = a.show(p.src), ask = plain(p.text, 30), long = Number(p.typeTo) > Number(p.times?.[0]) ? Math.min(1.05, p.typeTo - p.times[0]) : .8;
  return (t, c) => {
    const sent = glide(span(t, BEATS[1], .3)), top = 138 + 108 * sent, high = 1034 - top;
    a.come(a.laid(t, .1), () => { a.clip(40, top, 880, high, 44, () => { p.src ? a.pic(show, 40, top, 880, high, 0, .5) : a.shot(40, top, 880, high, 0);
      if (sent > 0) { c.save(); c.globalAlpha = sent * .72; a.box(40, top, 880, high, 0, a.panel); c.restore(); for (const i of range(26 * 26)) { const x = i % 26, y = Math.floor(i / 26), wave = .5 + .5 * Math.sin(x * .45 + y * .3 - t * 7); a.dot(57 + x * 33.8, top + 17 + y * 33.8, (1.5 + 8 * wave) * sent, a.ink); } } }); });
    a.come(sent, () => { const w = Math.min(840, a.width(ask, 52, 600) + 76); a.box(920 - w, 126, w, 96, 46, a.panel); a.text(ask, 920 - w + 38, 174, 52, {w: 600, max: w - 76}); }, 60);
    a.box(40, 1062, 880, 128, 64, a.panel); const now = sent > 0 ? '' : typed(ask, t, BEATS[0], long), w = now ? a.text(now, 92, 1126, 60, {w: 600, max: 640}) : 0;
    if (sent > 0) a.text(plain(p.title, 24), 92, 1126, 48, {fill: a.soft, max: 640}); else a.caret(92 + w, 1126, 62, t);
    const press = 1 - .1 * Math.sin(span(t, BEATS[1] - .12, .25) * Math.PI); a.dot(852, 1126, 46 * press, now || sent > 0 ? a.accent : a.edge); if (sent > .5) a.box(836, 1110, 32, 32, 7, '#FFFFFF'); else a.icon('up', 852, 1126, 48, '#FFFFFF', {wide: 2.6});
  };
});
