// The shot flies into its day on a plan of the week, and the other days fill up round it. For a content plan, a schedule, a course.
// Props: title, items (up to 7 of {label, title, src}; "src" may be left out), day (the shot's own row, from 1).
import {moment, SAMPLES, list, object, plain, number, mixAll, out, glide, span, FULL} from './_kit.js';

export const meta = {duration: 4.5, live: true, opens: true};
export const defaults = {title: 'A week of videos', day: 3, items: [['Mon', 'A mistake'], ['Tue', 'An answer'], ['Wed', 'My story'], ['Thu', 'A review'], ['Fri', 'The offer']].map(([label, title], i) => ({label, title, src: SAMPLES[i]}))};

export const mount = moment(defaults, {beats: [.1, .5], leave: 3.35}, (k, p) => {
  const {C} = k, items = list(p.items, 7, defaults.items).map(object).map(e => ({label: plain(e.label, 5), title: plain(e.title, 22), show: e.src ? k.show(e) : null})), mine = Math.max(0, Math.min(items.length - 1, Math.round(number(p.day)) - 1)), r = k.lean ? 0 : Math.min(k.round, 26), y0 = 430, step = Math.min(210, 1010 / items.length);
  return t => ({back(c) {
    const q = glide(span(t, .1, .7)) * (1 - glide(span(t, 3.35, .55))), a = out(span(t, .3, .3)) * (1 - out(span(t, 3.25, .2))); k.box(c, 0, 0, 1080, 1920, C.dark); c.globalAlpha = a; k.text(c, plain(p.title, 30), 70, 350, 130, C.light, 'left', 940);
    items.forEach((e, i) => { const y = y0 + i * step, h = step - 18, on = i === mine, come = out(span(t, .45 + Math.abs(i - mine) * .12, .35)), fill = on ? C.main : C.grey, ink = C.on(fill); c.globalAlpha = a * come; k.box(c, 70, y, 940, h, fill, r); k.text(c, e.label, 104, y + h / 2 + k.sizeFor(h * .46) * k.cap / 2, h * .46, on ? ink : C.mute, 'left', 150); k.text(c, e.title, 270, y + h / 2 + k.sizeFor(h * .54) * k.cap / 2, h * .54, ink, 'left', 510);
      if (!on && e.show) k.picture(c, e.show.picture, 1010 - h * 1.15, y + 10, h * 1.15 - 10, h - 20, r * .7, .5, .3); });
    c.globalAlpha = 1; const h = step - 18, y = y0 + mine * step, box = mixAll(FULL, [1010 - h * 1.15, y + 10, h * 1.15 - 10, h - 20], q); k.lv(...box, r * .7 * q);
  }});
});
