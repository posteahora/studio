// One take in three shapes: upright, square, wide. The frame changes its shape round the person, who stays whole. For "film
// once, post everywhere". Props: title (above), labels (the 3 plates).
import {moment, list, plain, out, glide, span, mixAll, FULL} from './_kit.js';

export const meta = {duration: 4, live: true, opens: true};
export const defaults = {title: 'one take', labels: ['upright', 'square', 'wide']};

const SHAPES = [[270, 330, 540, 960], [60, 440, 960, 860], [20, 640, 1040, 585]];
export const mount = moment(defaults, {beats: [1.15, 2.15], leave: 3.3}, (k, p) => {
  const {C} = k, labels = list(p.labels, 3).map(s => plain(s, 16));
  return t => ({back(c) {
    const away = 1 - glide(span(t, 3.3, .55)), q = glide(span(t, .05, .5)) * away; let place = mixAll(FULL, SHAPES[0], glide(span(t, .05, .5)));
    place = mixAll(place, SHAPES[1], glide(span(t, 1.15, .5))); place = mixAll(place, SHAPES[2], glide(span(t, 2.15, .5))); place = mixAll(place, FULL, 1 - away);
    const [x, y, w, h] = place, now = t < 1.35 ? 0 : t < 2.35 ? 1 : 2, inner = Math.min(w, h * .7), left = x + (w - inner) / 2, l = Math.min(60, (w - inner) / 4) * k.lean;
    k.ground(c, C.dark, C.grey); k.box(c, x + 18 * q, y + 18 * q, w, h, C.main); c.save(); c.beginPath(); c.rect(x, y, w, h); c.clip(); k.box(c, x, y, w, h, C.light);
    if (inner < w) { k.poly(c, [[left + inner + l, y], [x + w, y], [x + w, y + h], [left + inner - l, y + h]], C.main === C.light ? C.soft : C.main); c.beginPath(); c.moveTo(left + l, y); c.lineTo(left + inner + l, y); c.lineTo(left + inner - l, y + h); c.lineTo(left - l, y + h); c.clip(); }
    k.lv(left - l, y, inner + 2 * l, h); c.restore();
    if (away === 1 && t > .4) { const at = [.5, 1.55, 2.55][now]; k.text(c, plain(p.title, 24), 540, 270, 110, C.light, 'center', 940); k.plate(c, labels[now] ?? '', 540, 1360, 150, C.main, C.onMain, out(span(t, at, .3)), 'center'); }
  }});
});
