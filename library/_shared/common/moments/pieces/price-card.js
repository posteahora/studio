// The shot becomes the picture on a price card: a name, the old price struck out and the new one. For an offer, a course, a
// dish, a service. Props: title, was (the old price, may be left out), price, note.
import {moment, plain, mixAll, out, glide, span, FULL} from './_kit.js';

export const meta = {duration: 4.5, live: true, opens: true};
export const defaults = {title: 'Kitchen in ten days', was: '$4,200', price: '$2,900', note: 'until Friday'};

export const mount = moment(defaults, {beats: [.1, .9, 1.7], leave: 3.35}, (k, p) => {
  const {C} = k, r = k.lean ? 0 : Math.min(k.round, 48);
  return t => ({back(c) {
    const q = glide(span(t, .1, .6)) * (1 - glide(span(t, 3.35, .55))), [x, y, w, h] = mixAll(FULL, [110, 262, 860, 860], q), a = out(span(t, .5, .3)) * (1 - out(span(t, 3.2, .2)));
    k.ground(c, C.main, C.shade); c.save(); c.globalAlpha = q; c.shadowColor = 'rgba(0,0,0,.3)'; c.shadowBlur = 70; c.shadowOffsetY = 26; k.box(c, 70, 222, 940, 1260, C.light, r); c.restore(); k.lv(x, y, w, h, r * .7 * q, 1);
    if (a <= 0) return; c.globalAlpha = a; k.text(c, plain(p.title, 30), 112, 1236, 118, C.dark, 'left', 856);
    const was = plain(p.was, 12), price = plain(p.price, 12), e = out(span(t, .9, .35)), hit = out(span(t, 1.7, .4)); let left = 112;
    if (was) { c.globalAlpha = a * e; const z = 130, w0 = k.text(c, was, 112, 1412, z, C.mute, 'left', 330), cut = glide(span(t, 1.35, .3)); if (cut) k.box(c, 100, 1412 - k.sizeFor(z) * k.cap / 2 - 6, (w0 + 24) * cut, 12, C.mark); left += w0 + 50; }
    c.globalAlpha = a; c.save(); c.translate(0, (1 - hit) * 40); if (hit > 0) k.plate(c, price, left, 1282, 200, C.dark, C.light, hit); c.restore(); if (p.note) k.plate(c, plain(p.note, 20), 1010, 230, 84, C.dark, C.light, out(span(t, 2, .3)), 'right'); c.globalAlpha = 1;
  }});
});
