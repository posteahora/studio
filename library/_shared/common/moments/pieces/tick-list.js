// A list is written on the wall over the person and ticked off line by line. For steps, conditions, "what you need". Props: title,
// items (up to 4 lines), times (the second of each tick).
import {moment, list, plain, out, span} from './_kit.js';
import {stand, opened, shown, heading, mark} from './_stand.js';

export const meta = {duration: 4.5, live: true, opens: true, person: true};
export const defaults = {title: 'Before you open', items: ['Rent under 15%', 'Three suppliers', 'First ten clients']};

export const mount = moment(defaults, {beats: [1, 1.55, 2.1, 2.5], leave: 3.35}, (k, p) => {
  const {C} = k, lines = list(p.items, 4).map(s => plain(s, 24)).filter(Boolean), at = [1, 1.55, 2.1, 2.5], s = stand(k, {top: 880, room: 1120});
  return t => ({back(c) { s.wall(c, opened(t), () => {
    const a = shown(t, .3); c.globalAlpha = a; const h = heading(k, c, p.title, 262, {z: 118, fill: C.on(C.dark), most: 940}), y0 = 262 + h + 46, step = Math.min(124, (850 - y0) / lines.length);
    lines.forEach((line, i) => { const y = y0 + i * step, on = span(t, at[i], .3), e = out(span(t, .4 + i * .1, .35)); c.globalAlpha = a * e; k.box(c, 70, y, 940, 5, C.grey); c.globalAlpha = a * e * (on > 0 ? 1 : .55);
      const r = step * .27, my = y + step * .54; k.box(c, 70, my - r, r * 2, r * 2, on > 0 ? C.main : C.grey, k.lean ? 0 : Math.min(k.round, r)); mark(c, true, 70 + r, my, r * .72, C.onMain, on); k.text(c, line, 96 + r * 2, my + k.sizeFor(step * .72) * k.cap / 2, step * .72, C.light, 'left', 830 - r); });
    c.globalAlpha = 1;
  }); }});
});
