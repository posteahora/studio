// The shot is the picture of a podcast: a wave of sound runs under it with the name and the time. For an audio talk, an interview,
// a strong quote. Props: title, note (who is speaking).
import {moment, plain, mixAll, out, glide, span, range, FULL, PI} from './_kit.js';

export const meta = {duration: 4.5, live: true, opens: true};
export const defaults = {title: 'Why cheap repairs cost more', note: 'talk no. 12'};

export const mount = moment(defaults, {beats: [.1, .5], leave: 3.35}, (k, p) => {
  const {C} = k, r = k.lean ? 0 : Math.min(k.round, 60), bars = range(44).map(i => .22 + .78 * Math.abs(Math.sin(i * 1.7) * Math.cos(i * .53)));
  return t => ({back(c) {
    const q = glide(span(t, .1, .6)) * (1 - glide(span(t, 3.35, .55))), a = out(span(t, .5, .35)) * (1 - out(span(t, 3.2, .2))), box = mixAll(FULL, [190, 262, 700, 760], q); k.ground(c, C.dark, C.floor); c.save(); if (q > 0) { c.shadowColor = 'rgba(0,0,0,.45)'; c.shadowBlur = 80 * q; k.box(c, ...box, C.dark, r * q); } c.restore(); k.lv(...box, r * q);
    c.globalAlpha = a; k.text(c, plain(p.title, 34), 130, 1112, 104, C.light, 'left', 820); k.text(c, plain(p.note, 30), 130, 1190, 62, C.main, 'left', 820); const head = span(t, .5, 3.2) * .72 + .06, step = 820 / bars.length;
    bars.forEach((b, i) => { const h = 130 * b * (.55 + .45 * Math.abs(Math.sin(t * 6 + i * .9))) * out(span(t, .5 + i * .012, .3)); k.box(c, 130 + i * step, 1312 - h / 2, step * .56, h, i / bars.length < head ? C.main : C.grey, k.lean ? 0 : step * .28); });
    const clock = s => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`; k.text(c, clock(760 + t), 130, 1450, 58, C.soft, 'left', 200); k.text(c, clock(1840), 950, 1450, 58, C.mute, 'right', 200); c.globalAlpha = 1;
  }});
});
