// A line of growth is drawn behind the person from edge to edge and its last figure stands over it. For results of a month, sales,
// a cost that falls. Props: title, values (4 to 12 figures), unit ("$" goes in front, anything else behind), thousands.
import {moment, list, number, figure, plain, out, glide, span} from './_kit.js';
import {stand, opened, shown} from './_stand.js';

export const meta = {duration: 4.5, live: true, opens: true, person: true};
export const defaults = {title: 'Orders in a month', values: [40, 62, 55, 88, 120, 118, 170, 240], unit: ''};

export const mount = moment(defaults, {beats: [.35, .7, 2], leave: 3.35}, (k, p) => {
  const {C} = k, values = list(p.values, 12, defaults.values).map(number), low = Math.min(...values), high = Math.max(...values), s = stand(k, {top: 700, room: null, fill: C.dark}), unit = plain(p.unit, 6);
  const pts = values.map((v, i) => [-20 + 1120 * i / Math.max(1, values.length - 1), 1380 - 700 * (v - low) / Math.max(1e-9, high - low)]);
  return t => ({back(c) { s.wall(c, opened(t), () => {
    const a = shown(t, .25), q = glide(span(t, .6, 1.6)), x = -20 + 1120 * q, n = Math.min(pts.length - 1, Math.floor(q * (pts.length - 1) + 1e-6)), f = q * (pts.length - 1) - n, [x0, y0] = pts[n], [x1, y1] = pts[Math.min(n + 1, pts.length - 1)], y = y0 + (y1 - y0) * f, v = values[n] + ((values[n + 1] ?? values[n]) - values[n]) * f;
    c.globalAlpha = a; for (let i = 0; i < 6; i++) k.box(c, 0, 680 + i * 140, 1080, 3, C.grey);
    const line = () => { c.beginPath(); pts.slice(0, n + 1).forEach((e, i) => i ? c.lineTo(...e) : c.moveTo(...e)); c.lineTo(x, y); }; if (q > 0) { line(); c.lineTo(x, 1920); c.lineTo(-20, 1920); c.closePath(); c.globalAlpha = a * .22; c.fillStyle = C.main; c.fill(); c.globalAlpha = a; line(); c.strokeStyle = C.main; c.lineWidth = 16; c.lineJoin = 'round'; c.stroke(); }
    k.text(c, plain(p.title, 30), 70, 330, 92, C.light, 'left', 940); const said = figure(v, p.thousands ?? ','); k.text(c, unit === '$' || unit === '€' || unit === '£' ? unit + said : said + (unit ? ` ${unit}` : ''), 70, 380 + k.sizeFor(300) * k.cap, 300, C.main, 'left', 900); c.globalAlpha = 1;
  }); }});
});
