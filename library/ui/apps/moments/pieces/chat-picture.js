// An assistant draws a picture: a request, a field of dots that gathers, and the picture comes out of it. For pictures by AI, covers,
// product shots. Props: name, text (the request), src (the picture; without it the speaker's own shot).
import {app, out, span, plain, glide, range, PLACES} from '../../app.js';

export const meta = {duration: 4.5, live: true, opens: true};
export const defaults = {name: 'ChatGPT', text: 'Draw my cafe as a poster', src: PLACES[2]};

export const mount = app(defaults, {beats: [.3, 2]}, {name: p => p.name, icon: 'chat', tone: 'day', accent: '#17181A', full: true}, (a, p) => {
  const show = a.show(p.src), ask = plain(p.text, 38), N = 26;
  return (t, c) => {
    a.come(out(span(t, .3, .3)), () => { const w = Math.min(840, a.width(ask, 46) + 72); a.box(920 - w, 138, w, 92, 44, a.panel); a.text(ask, 920 - w + 36, 184, 46, {max: w - 72}); });
    const q = glide(span(t, 1.7, .8)); a.come(out(span(t, .6, .3)), () => { a.box(40, 268, 880, 880, 44, a.panel); a.clip(40, 268, 880, 880, 44, () => {
      if (q < 1) for (const i of range(N * N)) { const x = i % N, y = Math.floor(i / N), wave = .5 + .5 * Math.sin(x * .45 + y * .3 - t * 7); a.dot(57 + x * 33.8, 285 + y * 33.8, (2 + 7 * wave) * (1 - q), a.ink); }
      if (q > 0) { c.save(); c.globalAlpha = q; c.filter = q < 1 ? `blur(${(1 - q) * 40}px)` : 'none'; a.pic(show, 40, 268, 880, 880, 0); c.restore(); } }); });
    a.come(out(span(t, 2.5, .3)), () => ['get', 'heart', 'send'].forEach((name, i) => a.icon(name, 74 + i * 84, 1190, 46, a.soft)));
  };
});
