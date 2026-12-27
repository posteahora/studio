// The shot is suddenly the cover of a magazine: a big word behind the person, two lines on the chest, a bar code. For an
// introduction, a client's story, a big claim. Props: title (the big word), kicker (top left), sub (top right), items (2 lines).
import {moment, list, plain, land, out, glide, span, mix, range} from './_kit.js';

export const meta = {duration: 4, live: true, opens: true, person: true};
export const defaults = {title: 'BUSINESS', kicker: 'No. 12', sub: 'JANUARY', items: ['From 0 to 40 clients', 'in 90 days']};

export const mount = moment(defaults, {beats: [.6, .85], leave: 3.2}, (k, p) => {
  const {C} = k, word = plain(p.title, 14), lines = list(p.items, 2).map(s => plain(s, 28));
  return t => ({back(c) {
    const on = land(span(t, .05, .45)) * (1 - glide(span(t, 3.2, .4))); if (on < .02) { k.lv(0, 0, 1080, 1920); return; }
    const scale = mix(1, .86, on), size = Math.min(430, 100 * 990 / Math.max(1, k.width(c, word, 100))); k.ground(c, C.dark, C.grey, 1500, 1290);
    c.save(); c.translate(540, 960); c.rotate(-.035 * on * (k.lean || .5)); c.scale(scale, scale); c.translate(-540, -960); k.box(c, 30, 30, 1080, 1920, '#0006'); c.beginPath(); c.rect(0, 0, 1080, 1920); c.clip();
    k.ground(c, C.main, C.shade, 900, 620); k.text(c, plain(p.kicker, 16), 70, 90, 66, C.onMain); k.text(c, plain(p.sub, 16), 1010, 90, 66, C.onMain, 'right'); k.text(c, word, 540, 130 + k.sizeFor(size) * k.cap, size, C.onMain, 'center', 1000);
    k.person({line: 14, colour: C.edge, dy: 70}); k.plate(c, lines[0] ?? '', 60, 1290, 150, C.dark, C.light, out(span(t, .6, .35))); k.plate(c, lines[1] ?? '', 60, 1460, 130, C.light, C.dark, out(span(t, .85, .35)));
    if (t > 1.1) { k.box(c, 800, 1690, 220, 150, '#FFFFFF'); for (const i of range(26)) k.box(c, 816 + i * 7.4, 1704, i * 7 % 5 + 1.5, 122, '#111111'); }
    c.restore();
  }});
});
