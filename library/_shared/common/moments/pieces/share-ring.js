// A ring round the head fills up to a share, and the figure stands over it. For parts of a whole: time, clients, a budget.
// Props: value (per cent), label.
import {moment, number, plain, out, glide, span, PI} from './_kit.js';
import {stand, opened, shown} from './_stand.js';

export const meta = {duration: 4, live: true, opens: true, person: true};
export const defaults = {value: 73, label: 'come back within a month'};

export const mount = moment(defaults, {beats: [.35, 1.6], leave: 3.35}, (k, p) => {
  const {C} = k, value = Math.max(0, Math.min(100, number(p.value))), s = stand(k, {top: 760, room: null, fill: C.dark});
  return t => { const q = glide(span(t, .4, 1.2)), a = shown(t, .25); return {back(c) { s.wall(c, opened(t), () => {
      const f = k.face, y = (f.y + f.h * .42) * 1920 + s.sink(1), r = 420; c.globalAlpha = a; c.lineWidth = 80; c.strokeStyle = C.grey; c.beginPath(); c.arc(540, y, r, 0, 2 * PI); c.stroke(); if (q > 0) { c.strokeStyle = C.main; c.lineCap = k.lean ? 'butt' : 'round'; c.beginPath(); c.arc(540, y, r, -PI / 2, -PI / 2 + 2 * PI * value / 100 * q); c.stroke(); } c.globalAlpha = 1; }); },
    front(c) { if (a <= 0) return; c.globalAlpha = a; k.plate(c, `${Math.round(value * q)}%`, 540, 262, 210, C.main, C.onMain, out(span(t, .4, .35)), 'center'); k.plate(c, plain(p.label, 34), 540, 474, 92, C.light, C.dark, out(span(t, 1.3, .35)), 'center'); c.globalAlpha = 1; }}; };
});
