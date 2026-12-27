// The person talks to themselves: the frame splits, an objection above, the answer below, and the one who is silent goes dim.
// For objections, questions of clients, a dialogue. Props: a (what the client says), b (the answer).
import {moment, headOf, plain, out, glide, span, mix} from './_kit.js';

export const meta = {duration: 4, live: true, opens: true};
export const defaults = {a: '"It is too expensive"', b: 'Compared to what?'};

export const mount = moment(defaults, {beats: [.75, 1.75], leave: 3.3}, (k, p) => {
  const {C} = k;
  return t => ({back(c) {
    const open = glide(span(t, .05, .55)) * (1 - glide(span(t, 3.3, .55))), y0 = mix(2140, k.edge(1050, 870), open), y1 = mix(1920, k.edge(870, 1050), open), answer = span(t, 1.75, .2) * open, dim = '#000000', [, , , neck] = headOf(k.face), high = Math.min(0, 850 - neck * 1920), low = Math.max(560, 1775 - neck * 1920);
    k.box(c, 0, 0, 1080, 1920, C.main); c.save(); c.translate(1080, mix(1920, low, open)); c.scale(-1, 1); k.lv(0, 0, 1080, 1920); c.restore();
    c.globalAlpha = .6 * (1 - answer) * open; k.box(c, 0, 0, 1080, 1920, dim); c.globalAlpha = 1;
    c.save(); c.beginPath(); c.moveTo(0, 0); c.lineTo(1080, 0); c.lineTo(1080, y1); c.lineTo(0, y0); c.clip(); k.lv(0, mix(0, high, open), 1080, 1920); c.globalAlpha = .6 * answer; k.box(c, 0, 0, 1080, 1920, dim); c.restore(); c.globalAlpha = 1;
    if (open > .02) k.poly(c, [[0, y0 - 12], [1080, y1 - 12], [1080, y1 + 12], [0, y0 + 12]], C.main);
    if (open > .9) { k.plate(c, plain(p.a, 32), 60, k.edge(835, 730), 130, C.light, C.dark, out(span(t, .75, .3))); k.plate(c, plain(p.b, 32), 1000, k.edge(985, 1010), 130, C.main, C.onMain, out(span(t, 1.8, .3)), 'right'); }
  }});
});
