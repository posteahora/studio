// A request is typed over the shot and sent; the answer sweeps up from below: the same shot, edited. For AI tools, assistants,
// "I just asked for it". Props: label (the heading), value (what is typed, up to 34 letters), title and items (on the edited shot).
import {moment, list, plain, land, fall, out, glide, span, clamp} from './_kit.js';

export const meta = {duration: 4, live: true, opens: true};
export const defaults = {label: 'Your request', value: 'turn this into a video', title: '3 MISTAKES', items: ['you do not', 'need to edit', 'to sell']};

export const mount = moment(defaults, {beats: [.4, 1.7], leave: 3.55}, (k, p) => {
  const {C} = k, title = plain(p.title, 18), captions = list(p.items, 4).map(s => plain(s, 22)).filter(Boolean), words = plain(p.value, 38).split(' '), rows = ['', ''];
  for (const word of words) { const i = !rows[1] && (rows[0] + ' ' + word).trim().length <= 17 ? 0 : 1; rows[i] = (rows[i] + ' ' + word).trim(); }
  const size = Math.min(104, ...rows.map(row => row ? 104 * 700 / Math.max(700, k.width(document.createElement('canvas').getContext('2d'), row, 104)) : 104)), whole = rows[0].length + rows[1].length, r = k.lean ? 0 : k.round;
  return t => ({back(c) {
    const up = land(span(t, .05, .45)), typed = Math.floor(clamp((t - .4) / 1.05) * whole), sent = t > 1.7, gone = fall(span(t, 2.05, .35)), sweep = glide(span(t, 2, .6)), calm = 1 - glide(span(t, 3.55, .4));
    k.lv(0, 0, 1080, 1920);
    if (sweep > 0) {
      const y = 1920 - sweep * 2250, a = k.edge(y + 160, y - 60), b = k.edge(y - 60, y + 160);
      c.save(); c.beginPath(); c.moveTo(0, a); c.lineTo(1080, b); c.lineTo(1080, 1920); c.lineTo(0, 1920); c.clip(); k.edited(0, 0, 1080, 1920, 0, t, {title, captions, open: out(span(t, 2.55, .35)) * calm, zoom: 1 + .2 * calm, words: t > 2.4 && calm > .6}); c.restore();
      if (sweep < 1) k.poly(c, [[0, a - 30], [1080, b - 30], [1080, b + 10], [0, a + 10]], C.main);
    }
    if (gone < 1) {
      c.save(); c.translate(0, (1 - up) * 1000 + gone * 1000 - 100); k.box(c, 104, 1216, 900, 360, C.main, r); k.box(c, 80, 1190, 900, 360, C.light, r); k.box(c, 80, 1190, 900, 84, C.dark, r && [r, r, 0, 0]); k.text(c, plain(p.label, 26), 116, 1252, 62, C.light, 'left', 820);
      const first = rows[0].slice(0, typed), second = rows[1].slice(0, Math.max(0, typed - rows[0].length)); k.text(c, first, 116, 1382, size, C.dark, 'left', 720); k.text(c, second, 116, 1496, size, C.dark, 'left', 720);
      if (!sent && Math.floor(t * 4) % 2) { const low = typed > rows[0].length; k.box(c, 126 + k.width(c, low ? second : first, size), low ? 1418 : 1304, 10, 90, C.mark); }
      const q = t > 1.6 && t < 1.75 ? .86 : 1; c.translate(886, 1450); c.scale(q, q); k.box(c, -66, -66, 132, 132, sent ? C.dark : C.mark, r && 40);
      k.poly(c, sent ? [[-34, 2], [-10, 26], [34, -28], [46, -16], [-10, 52], [-46, 14]] : [[-40, 8], [0, -38], [40, 8], [14, 8], [14, 44], [-14, 44], [-14, 8]], sent ? C.main : C.on(C.mark)); c.restore();
    }
  }});
});
