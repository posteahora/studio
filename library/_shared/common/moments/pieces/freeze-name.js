// The picture stops, the person is cut out of it on the theme's colour, and their name and work land on the chest; then the video
// goes on. For an introduction, a guest, a client. Props: title (the name), sub (who they are).
import {moment, plain, out, glide, span} from './_kit.js';

export const meta = {duration: 4, live: true, opens: true, person: true, freeze: .72};
export const defaults = {title: 'ANA LOPEZ', sub: 'lawyer, 12 years with small firms'};

export const mount = moment(defaults, {beats: [.72, 1, 1.3], leave: 3.1, freeze: [.72, 3.3]}, (k, p) => {
  const {C} = k;
  return t => ({back(c) {
    k.lv(0, 0, 1080, 1920); if (t < .72 || t >= 3.3) return;
    const e = out(span(t, .72, .35)), away = 1 - glide(span(t, 3.1, .2)), q = out(span(t, .72, .3)) * away, y = 2150 - 2300 * e;
    c.save(); c.globalAlpha = away; c.beginPath(); c.moveTo(0, 1920); c.lineTo(1080, 1920); c.lineTo(1080, k.edge(y - 230, y)); c.lineTo(0, k.edge(y, y - 230)); c.clip(); k.ground(c, C.main, C.dark, 1010, 740); c.restore();
    k.person({line: 15 * q, colour: C.edge === C.dark ? C.dark : C.light, scale: 1 + .05 * q, dy: 20 * q}); c.globalAlpha = away;
    k.plate(c, plain(p.title, 20), 70, 1180, 210, C.light, C.dark, out(span(t, 1, .35))); k.plate(c, plain(p.sub, 44), 70, 1410, 102, C.main, C.onMain, out(span(t, 1.3, .35))); c.globalAlpha = 1;
  }});
});
