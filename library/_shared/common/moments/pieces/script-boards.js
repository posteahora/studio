// The shot becomes frame 1 of a drawn plan: six frames with their lines, ticked off one by one. For scripts, shot lists, a plan
// of anything visual. Props: title, items (6 of {src, text}; an entry without "src" shows the shot itself).
// The shot stands narrower than its cell, so that the head and the shoulders are both in it.
import {moment, list, object, plain, out, glide, span, mixAll, FULL} from './_kit.js';
import {photo} from '/library/_shared/samples.js';

export const meta = {duration: 4, live: true, opens: true};
export const defaults = {title: 'Script: 6 shots, 30 seconds', items: [{text: '"You lose clients"'}, {src: photo('book'), text: 'Look at your week'}, {src: photo('dough'), text: 'She did this'}, {src: photo('cake'), text: 'One shoot'}, {src: photo('cafe'), text: 'Your team'}, {text: 'Write to me'}]};

const cell = i => [70 + (i % 2) * 490, 330 + Math.floor(i / 2) * 480, 450, 360];
const inner = i => { const [x, y, w, h] = cell(i); return [x + w / 2 - h * .4, y, h * .8, h]; };
export const mount = moment(defaults, {beats: [1.5], leave: 3.3}, (k, p) => {
  const {C} = k, items = list(p.items, 6, [{}]).map(object).map((e, i) => ({show: i ? k.show(e) : null, text: plain(e.text, 30)}));
  return t => ({back(c) {
    const open = glide(span(t, .05, .6)) * (1 - glide(span(t, 3.3, .6))), ticked = t < 1.5 ? -1 : Math.min(5, Math.floor((t - 1.5) / .28));
    k.box(c, 0, 0, 1080, 1920, C.light); k.poly(c, [[0, 0], [1080, 0], [1080, k.edge(210, 290)], [0, k.edge(290, 210)]], C.main === C.light ? C.dark : C.main); k.text(c, plain(p.title, 40), 70, 205, 84, C.main === C.light ? C.light : C.onMain, 'left', 940);
    items.forEach((item, i) => {
      const [x, y, w, h] = cell(i), e = out(span(t, .45 + i * .1, .35)); if (e <= 0) return;
      c.save(); c.globalAlpha = e; c.translate(0, (1 - e) * 80); k.box(c, x + 12, y + 12, w, h, i <= ticked ? C.mark : C.soft);
      if (!i || item.show?.own) k.box(c, x, y, w, h, C.main === C.light ? C.grey : C.main); if (item.show?.own) k.lv(...inner(i)); else if (item.show) k.picture(c, item.show.picture, x, y, w, h, 0, .5, .25);
      k.box(c, x, y, 64, 84, C.dark); k.text(c, String(i + 1), x + 32, y + 68, 76, C.main, 'center'); k.text(c, item.text, x, y + h + 78, 62, C.dark, 'left', w); c.restore();
    });
    k.lv(...mixAll(FULL, inner(0), open)); if (open > .95) { k.box(c, 70, 330, 64, 84, C.dark); k.text(c, '1', 102, 398, 76, C.main, 'center'); }
  }});
});
