// Messages come up beside the person one after another, and the last one is their answer. For clients' questions, a talk, requests.
// Props: items (3 or 4 lines; the last one is the answer), times (the second of each).
import {moment, list, plain, land, out, span} from './_kit.js';
import {stand, opened} from './_stand.js';

export const meta = {duration: 4.5, live: true, opens: true, person: true};
export const defaults = {items: ['How much is it?', 'Can I pay monthly?', 'Yes, from $90']}, AT = [.45, 1.15, 1.9, 2.4];

export const mount = moment(defaults, {beats: AT, leave: 3.35}, (k, p) => {
  const {C} = k, lines = list(p.items, 4, defaults.items).map(s => plain(s, 26)).filter(Boolean), s = stand(k, {top: 880, room: 1120, fill: C.pale}), h = 142, pen = document.createElement('canvas').getContext('2d');
  return t => ({back(c) { s.wall(c, opened(t), () => { const a = 1 - out(span(t, 3.2, .2)), came = lines.map((_, i) => land(span(t, AT[i], .4))), all = came.reduce((x, y) => x + Math.min(1, y), 0);
    lines.forEach((line, i) => { const q = came[i]; if (q <= 0) return; const mine = i === lines.length - 1, z = 92, w = Math.min(840, k.width(pen, line, z) + 90), y = 262 + (lines.length < 4 ? 30 : 0) + i * (h + (lines.length < 4 ? 34 : 14)), x = mine ? 1010 - w : 70, r = k.lean ? 0 : Math.min(Math.max(k.round, 18), h / 2);
      c.save(); c.globalAlpha = a * Math.min(1, q); c.translate(mine ? 1010 : 70, y + h); c.scale(q, q); c.translate(mine ? -1010 : -70, -y - h); c.beginPath(); c.roundRect(x, y, w, h, mine ? [r, r, 4, r] : [r, r, r, 4]); c.fillStyle = mine ? C.main : C.dark; c.fill(); k.text(c, line, x + 45, y + h / 2 + k.sizeFor(z) * k.cap / 2, z, mine ? C.onMain : C.light, 'left', w - 90); c.restore(); }); }); }});
});
