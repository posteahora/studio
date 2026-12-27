// A wall of colour behind the person with one word on it; a cut runs across, the halves fall apart and the room is back. For the
// one strong word of a video: stop, enough, never. Props: title (one short word).
import {moment, plain, out, glide, span, range} from './_kit.js';

export const meta = {duration: 4, live: true, opens: true, person: true};
export const defaults = {title: 'ENOUGH'};

export const mount = moment(defaults, {beats: [.1, 1.72]}, (k, p) => {
  const {C} = k, wall = Object.assign(document.createElement('canvas'), {width: 1080, height: 1920}), x = wall.getContext('2d'), word = plain(p.title, 12);
  return t => ({back(c) {
    const parted = glide(span(t, 1.9, .75)), e = out(span(t, .1, .45)), a = k.edge(740, 480), b = k.edge(480, 740); k.lv(0, 0, 1080, 1920); if (t <= .1 || parted >= 1) return;
    k.ground(x, C.main, C.shade, 1300, 1080); const size = 100 * 1010 / Math.max(1, k.width(x, word, 100)); k.text(x, word, 540 - (1 - e) * 1100, Math.min(700, 330 + k.sizeFor(Math.min(size, 520)) * k.cap * .75), Math.min(size, 520), C.onMain, 'center', 1010);
    const open = out(span(t, .1, .3));
    for (const sign of [-1, 1]) { c.save(); c.translate(sign * parted * 170, sign * parted * 1250 + (sign < 0 ? -1 : 1) * (1 - open) * 1500); c.beginPath(); const s = (b - a) / 1080, l = a - 300 * s, r = a + 1400 * s; if (sign < 0) [[-300, -900], [1400, -900], [1400, r], [-300, l]].forEach((q, i) => i ? c.lineTo(...q) : c.moveTo(...q)); else [[-300, l], [1400, r], [1400, 2900], [-300, 2900]].forEach((q, i) => i ? c.lineTo(...q) : c.moveTo(...q)); c.closePath(); c.clip(); c.drawImage(wall, 0, 0); c.restore(); }
    const cut = span(t, 1.72, .18); if (!parted && cut > 0) k.poly(c, [[0, a], [1080 * cut, a + (b - a) * cut], [1080 * cut, a + (b - a) * cut + 12], [0, a + 12]], C.on(C.main));
    k.person();
  }});
});
