// Two sheets over the person: how it is done wrongly and how it should be. For mistakes, advice, comparisons. Props: a, b (the two
// lines), labels (the two plates).
import {moment, list, plain, out, glide, span} from './_kit.js';
import {stand, opened, shown, heading, mark} from './_stand.js';

export const meta = {duration: 4.5, live: true, opens: true, person: true};
export const defaults = {a: 'Post when you feel like it', b: 'Three videos every week', labels: ['No', 'Yes']};

export const mount = moment(defaults, {beats: [.35, 1.6], leave: 3.35}, (k, p) => {
  const {C} = k, names = list(p.labels, 2, defaults.labels), s = stand(k, {top: 880, room: 1120, fill: C.grey});
  return t => ({back(c) { s.wall(c, opened(t), () => {
    const a = shown(t, .2), says = out(span(t, 1.6, .4)); c.globalAlpha = a;
    [[p.a, C.dark, C.light, .3, 0], [p.b, C.main, C.onMain, 1.6, 1]].forEach(([line, fill, ink, at, i]) => {
      const e = i ? glide(span(t, at, .4)) : out(span(t, at, .4)), x = i ? 556 : 60, w = 464, y = 262 + (1 - e) * (i ? 0 : 60), h = 560; if (e <= 0) return;
      c.save(); c.globalAlpha = a * (i ? 1 : e * (1 - .45 * says)); if (i) { c.beginPath(); c.rect(x, y, w * e, h); c.clip(); }
      k.box(c, x, y, w, h, fill, k.lean ? 0 : Math.min(k.round, 40)); mark(c, !!i, x + 92, y + 92, 42, ink, span(t, at + .2, .35)); k.text(c, plain(names[i], 10), x + 160, y + 92 + k.sizeFor(92) * k.cap / 2, 92, ink, 'left', w - 190);
      const words = plain(line, 40).split(' '), rows = ['']; for (const word of words) { const next = `${rows.at(-1)} ${word}`.trim(); if (rows.at(-1) && k.width(c, next, 100) > w - 84) rows.push(word); else rows[rows.length - 1] = next; }
      rows.slice(0, 4).forEach((row, n) => k.text(c, row, x + 44, y + 262 + n * 94, 100, ink, 'left', w - 84)); c.restore();
    });
    c.globalAlpha = 1;
  }); }});
});
