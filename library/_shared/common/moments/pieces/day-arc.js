// The sun goes round behind the head from morning to evening and stops at the hours of a plan. For a routine, opening hours, a
// day of work. Props: items (3 or 4 of {time, title}), times (the second of each).
import {moment, list, object, plain, glide, out, span, PI, clamp, mix} from './_kit.js';
import {stand, opened, shown} from './_stand.js';

export const meta = {duration: 5, live: true, opens: true, person: true};
export const defaults = {items: [{time: '7:00', title: 'Bake'}, {time: '12:00', title: 'Film'}, {time: '19:00', title: 'Answer'}]}, AT = [.5, 1.4, 2.3, 2.8];

export const mount = moment(defaults, {beats: AT, leave: 3.4}, (k, p) => {
  const {C} = k, items = list(p.items, 4, defaults.items).map(object).map(e => ({time: plain(e.time, 7), title: plain(e.title, 20)})), n = items.length, s = stand(k, {top: 800, room: null, fill: C.dark, foot: null}), place = i => n < 2 ? .5 : .12 + .76 * i / (n - 1), spot = q => [540 - Math.cos(q * PI) * 440, 1120 - Math.sin(q * PI) * 470];
  return t => { const now = clamp(AT.slice(0, n).filter(at => t >= at).length - 1, 0, n - 1), q = now ? mix(place(now - 1), place(now), glide(span(t, AT[now], .6))) : mix(-.05, place(0), glide(span(t, .15, .6))), a = shown(t, .25);
    return {back(c) { s.wall(c, opened(t, 3.4), () => { c.globalAlpha = a; c.strokeStyle = C.mute; c.lineWidth = 5; c.setLineDash([4, 22]); c.lineCap = 'round'; c.beginPath(); for (let i = 0; i <= 40; i++) c.lineTo(...spot(i / 40)); c.stroke(); c.setLineDash([]);
      items.forEach((_, i) => { const [x, y] = spot(place(i)); c.fillStyle = i <= now ? C.main : C.mute; c.beginPath(); c.arc(x, y, 16, 0, 2 * PI); c.fill(); }); const [x, y] = spot(q), g = c.createRadialGradient(x, y, 40, x, y, 420); g.addColorStop(0, C.main); g.addColorStop(1, 'rgba(0,0,0,0)'); c.globalAlpha = a * .32; c.fillStyle = g; c.fillRect(x - 420, y - 420, 840, 840); c.globalAlpha = a; c.fillStyle = C.main; c.beginPath(); c.arc(x, y, 84, 0, 2 * PI); c.fill(); c.globalAlpha = 1; }); },
    front(c) { if (a <= 0 || !n) return; c.globalAlpha = a; const e = out(span(t, AT[now] + .1, .35)); k.plate(c, items[now].time, 540, 262, 190, C.main, C.onMain, e, 'center'); k.plate(c, items[now].title, 540, 446, 92, C.light, C.dark, e, 'center'); c.globalAlpha = 1; }}; };
});
