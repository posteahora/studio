// A question over the person and two answers whose bars fill up. For votes, choices, "what would you take". Props: title (the
// question), items (2 or 3 of {label, value}, the values in per cent).
import {moment, list, object, number, plain, out, glide, span} from './_kit.js';
import {stand, opened, shown, heading} from './_stand.js';

export const meta = {duration: 4.5, live: true, opens: true, person: true};
export const defaults = {title: 'Rent or buy?', items: [{label: 'Rent', value: 38}, {label: 'Buy', value: 62}]};

export const mount = moment(defaults, {beats: [.35, 1.2], leave: 3.35}, (k, p) => {
  const {C} = k, items = list(p.items, 3, defaults.items).map(object).map(e => ({label: plain(e.label, 16), value: Math.max(0, Math.min(100, number(e.value)))})), best = Math.max(...items.map(e => e.value)), s = stand(k, {top: 880, room: 1120, fill: C.main});
  return t => ({back(c) { s.wall(c, opened(t), () => {
    const a = shown(t, .25); c.globalAlpha = a; const h = heading(k, c, p.title, 262, {z: 150, fill: C.onMain}), y0 = 262 + h + 60, step = Math.min(170, (860 - y0) / items.length);
    items.forEach((e, i) => { const y = y0 + i * step, high = step - 26, r = k.lean ? 0 : Math.min(k.round, high / 2), q = glide(span(t, 1.2 + i * .12, .9)), w = 940 * e.value / 100 * q, top = e.value === best, ink = C.light, into = top ? C.dark : C.mute;
      c.save(); c.beginPath(); c.roundRect(70, y, 940, high, r); c.clip(); k.box(c, 70, y, 940, high, C.onMain === C.dark ? C.soft : C.shade); if (w > 0) k.box(c, 70, y, w, high, into); c.restore();
      const mid = y + high / 2 + k.sizeFor(high * .66) * k.cap / 2, ground = C.onMain === C.dark ? C.soft : C.shade, tone = x => x < 70 + w ? C.on(into) : C.on(ground);
      k.text(c, e.label, 106, mid, high * .66, tone(200), 'left', 560); if (q > .02) k.text(c, `${Math.round(e.value * q)}%`, 976, mid, high * .66, tone(930), 'right', 260); });
    c.globalAlpha = 1;
  }); }});
});
