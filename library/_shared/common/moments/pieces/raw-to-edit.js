// One shot, two halves: grey as it was filmed, and edited. The edge slides across until only the edited one is left.
// For before and after of the video itself. Props: a, b (the two plates), title (the title on the edited one), items (its captions).
import {moment, list, plain, out, glide, span, mix} from './_kit.js';

export const meta = {duration: 4, live: true, opens: true};
export const defaults = {a: 'raw', b: 'edited', title: '3 MISTAKES', items: ['you do not', 'need to edit', 'to sell']};

export const mount = moment(defaults, {beats: [.4, 2.1], leave: 3.55}, (k, p) => {
  const {C} = k, title = plain(p.title, 18), captions = list(p.items, 4).map(s => plain(s, 22)).filter(Boolean);
  return t => ({back(c) {
    const x = t < .4 ? 1300 : mix(1300, 540, glide(span(t, .4, .55))) - 800 * glide(span(t, 2.1, .6)), calm = 1 - glide(span(t, 3.55, .4)), names = 1 - span(t, 2.1, .15);
    c.filter = `grayscale(${span(t, 0, .25).toFixed(3)}) contrast(${(1 - .18 * span(t, 0, .25)).toFixed(3)})`; k.lv(0, 0, 1080, 1920); c.filter = 'none';
    k.strip(c, x, 1500, () => k.edited(0, 0, 1080, 1920, 0, t, {title, captions, open: out(span(t, 2.5, .35)) * calm, zoom: 1 + .2 * calm, words: t > 2.2 && calm > .6}));
    if (t > .4 && x > -200) k.strip(c, x - 14, x + 14, () => k.box(c, 0, 0, 1080, 1920, C.main));
    if (names > 0) { c.globalAlpha = names; k.plate(c, plain(p.a, 14), 70, 1290, 140, C.dark, C.light, out(span(t, .15, .3))); k.plate(c, plain(p.b, 14), 600, 1450, 140, C.main, C.onMain, out(span(t, .95, .3))); c.globalAlpha = 1; }
  }});
});
