// The shot becomes a small card and its numbers grow beside it, over a line that takes off. For results of a video, a campaign, a
// month. Props: items (up to 3 of {label, value}; the value is a number), note (the plate below), thousands ("," or ".").
import {moment, list, object, plain, number, figure, out, glide, span, mixAll, range, clamp, FULL} from './_kit.js';

export const meta = {duration: 4, live: true, opens: true};
export const defaults = {items: [{label: 'views', value: 212480}, {label: 'saves', value: 9312}, {label: 'shares', value: 4077}], note: 'in 30 days', thousands: ','};

export const mount = moment(defaults, {beats: [.55, .8, 1.05, 1.5], leave: 3.35}, (k, p) => {
  const {C} = k, items = list(p.items, 3, [{}]).map(object).map(e => ({label: plain(e.label, 20), value: number(e.value)})), height = x => 1500 - (x < .55 ? x * 160 : 88 + ((x - .55) / .45) ** 2 * 660);
  return t => ({back(c) {
    const open = glide(span(t, .05, .6)) * (1 - glide(span(t, 3.35, .55))), drawn = glide(span(t, .5, 1.6)); k.box(c, 0, 0, 1080, 1920, C.dark); c.save(); c.globalAlpha = clamp(open * 1.5);
    const line = range(61).map(i => [i / 60 * drawn * 1080, height(i / 60 * drawn)]), end = line[60]; k.poly(c, [[0, 1920], ...line, [end[0], 1920]], C.edge === C.light ? C.main : C.grey);
    c.strokeStyle = C.light; c.lineWidth = 16; c.lineJoin = 'round'; c.beginPath(); line.forEach((q, i) => i ? c.lineTo(...q) : c.moveTo(...q)); c.stroke(); k.box(c, Math.min(1040, end[0]) - 28, end[1] - 28, 56, 56, C.light, 28);
    items.forEach((item, i) => { const at = [.55, .8, 1.05][i], e = out(span(t, at, .4)); if (e <= 0) return; c.save(); c.translate((1 - e) * -700, 0); k.text(c, figure(item.value * glide(span(t, at, 1.1)), p.thousands), 70, [350, 580, 760][i], [190, 130, 130][i], i ? C.light : C.main, 'left', 560); k.text(c, item.label, 70, [416, 646, 826][i], 66, C.soft, 'left', 560); c.restore(); }); c.restore();
    const [x, y, w, h] = mixAll(FULL, [660, 200, 350, 622], open); c.save(); c.translate(x + w / 2, y + h / 2); c.rotate(.05 * open * k.lean); k.box(c, -w / 2 + 16 * open, -h / 2 + 16 * open, w, h, C.main); k.lv(-w / 2, -h / 2, w, h); c.restore();
    if (open > .9) k.plate(c, plain(p.note, 26), 70, 1370, 130, C.dark, C.light, out(span(t, 1.5, .35)));
  }});
});
