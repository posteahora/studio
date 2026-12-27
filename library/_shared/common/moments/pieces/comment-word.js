// The last seconds of a video: write a word and get all of these. The shot becomes tile 1 of a grid that fills up. It ends on
// the grid. Props: title (the ask, with the word), note (what they get), items (up to 12 of {src}; without "src" the shot itself).
import {moment, SAMPLES, list, plain, out, glide, span, mixAll, FULL} from './_kit.js';

export const meta = {duration: 4, live: true, opens: true};
export const defaults = {title: 'Write "REEL"', note: 'and I send you all 12', items: [...SAMPLES, ...SAMPLES.slice(0, 4)].map(src => ({src}))};

const cell = i => [60 + (i % 4) * 244, 700 + Math.floor(i / 4) * 330, 228, 304];
export const mount = moment(defaults, {beats: [.45, .75]}, (k, p) => {
  const {C} = k, items = list(p.items, 12, [{}]).map(e => k.show(e));
  return t => ({back(c) {
    k.ground(c, C.main, C.shade, 1500, 1300); k.plate(c, plain(p.title, 24), 540, 270, 190, C.dark, C.light, out(span(t, .45, .35)), 'center'); k.plate(c, plain(p.note, 34), 540, 500, 110, C.edge, C.on(C.edge), out(span(t, .75, .35)), 'center');
    items.forEach((show, i) => {
      const [x, y, w, h] = cell(i), here = i ? t > .85 + i * .12 : t > .6;
      if (!i) k.lv(...mixAll(FULL, cell(0), glide(span(t, .05, .6))));
      else { const e = glide(span(t, .6 + i * .12, .35)); if (e <= 0) return; const top = y + h - e * (h + 70); c.save(); c.beginPath(); c.moveTo(x, y + h); c.lineTo(x + w, y + h); c.lineTo(x + w, top); c.lineTo(x, top + 70 * k.lean); c.closePath(); c.clip(); c.beginPath(); c.rect(x, y, w, h); c.clip(); k.picture(c, show.picture, x, y, w, h, 0, .5, .25, 1.25 - .25 * e); c.restore(); }
      if (here) { k.box(c, x, y, 62, 62, C.dark); k.text(c, String(i + 1), x + 31, y + 51, 56, C.main, 'center'); }
    });
  }});
});
