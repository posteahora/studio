// The shot goes on the air: a counter of viewers climbs, questions run up from below and hearts rise. For a broadcast, a webinar,
// an announcement. Props: label ("Live"), value (viewers), items (up to 5 comments), title (on the chest).
import {moment, list, plain, number, figure, out, glide, span, range} from './_kit.js';

export const meta = {duration: 4.5, live: true, opens: true};
export const defaults = {label: 'Live', value: 2480, title: 'Today at 19:00', items: ['What about the price?', 'Greetings from Cordoba', 'Show the kitchen!', 'I am taking notes', 'Finally!']};

export const mount = moment(defaults, {beats: [.2, 2], leave: 3.4}, (k, p) => {
  const {C} = k, said = list(p.items, 5, defaults.items).map(s => plain(s, 28)).filter(Boolean);
  return t => ({back(c) {
    k.lv(0, 0, 1080, 1920); const a = out(span(t, .1, .35)) * (1 - out(span(t, 3.5, .35))); if (a <= 0) return; c.globalAlpha = a; const g = c.createLinearGradient(0, 1000, 0, 1920); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(.7, C.dark); c.fillStyle = g; c.globalAlpha = a * .82; c.fillRect(0, 1000, 1080, 920); c.globalAlpha = a;
    k.plate(c, plain(p.label, 8), 70, 262, 96, C.main, C.onMain, out(span(t, .15, .3))); const n = figure(number(p.value) * glide(span(t, .3, 2.6)), p.thousands ?? ','); k.plate(c, n, 1010, 262, 96, C.dark, C.light, out(span(t, .25, .3)), 'right');
    c.save(); c.beginPath(); c.rect(0, 1130, 820, 210); c.clip(); const up = glide(span(t, .5, .3)) + glide(span(t, 1.05, .3)) + glide(span(t, 1.6, .3)) + glide(span(t, 2.15, .3)) + glide(span(t, 2.7, .3)); said.forEach((line, i) => { const y = 1340 + (i - up) * 112; if (y < 960 || y > 1360) return; k.box(c, 70, y, Math.min(700, k.width(c, line, 72) + 60), 96, C.dark, k.lean ? 0 : Math.min(k.round, 48)); k.text(c, line, 100, y + 48 + k.sizeFor(72) * k.cap / 2, 72, C.light, 'left', 640); }); c.restore();
    range(9).forEach(i => { const f = (t * .42 + i * .37) % 1, x = 930 + Math.sin(f * 5 + i * 2) * 46; c.globalAlpha = a * Math.sin(f * Math.PI); k.heart(c, x, 1330 - f * 620, 24 + i % 3 * 9, i % 2 ? C.main : C.light); }); c.globalAlpha = a;
    k.plate(c, plain(p.title, 26), 70, 1366, 118, C.light, C.dark, out(span(t, 2, .35))); c.globalAlpha = 1;
  }});
});
