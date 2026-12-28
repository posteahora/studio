// A figure as tall as the frame stands behind the person and changes with every step; the step's name stands over it. For
// instructions, reasons, a short list said aloud. Props: items (2 to 4 names), times (the second of each).
import {moment, list, plain, out, glide, span, clamp} from './_kit.js';
import {stand, opened, shown} from './_stand.js';

export const meta = {duration: 5, live: true, opens: true, person: true};
export const defaults = {items: ['Find the pain', 'Show the way out', 'Name the price']}, AT = [.35, 1.35, 2.3, 2.85];

export const mount = moment(defaults, {beats: AT, leave: 3.4}, (k, p) => {
  const {C} = k, items = list(p.items, 4).map(s => plain(s, 24)).filter(Boolean), s = stand(k, {top: 780, room: null, fill: C.main});
  return t => { const now = clamp(AT.slice(0, items.length).filter(at => t >= at).length - 1, 0, items.length - 1), gone = 1 - out(span(t, 3.25, .2));
    return {back(c) { s.wall(c, opened(t, 3.4), () => { items.forEach((_, i) => { const come = out(span(t, AT[i], .45)), go = i < items.length - 1 ? glide(span(t, AT[i + 1] - .05, .35)) : 0; if (come <= 0 || go >= 1) return;
      c.save(); c.beginPath(); c.rect(0, 420, 1080, 1500); c.clip(); c.globalAlpha = gone; k.text(c, String(i + 1), 540, 470 + k.sizeFor(900) * k.cap + (1 - come) * 1500 - go * 1600, 900, C.onMain, 'center', 980); c.restore(); }); }); },
    front(c) { if (t < .35 || !items.length) return; c.globalAlpha = gone; k.plate(c, items[now], 540, 262, 140, C.dark, C.light, out(span(t, AT[now] + .15, .35)), 'center'); c.globalAlpha = 1; }}; };
});
