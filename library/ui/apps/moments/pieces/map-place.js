// A map: the way is drawn along the streets and the pin falls on your place. For a cafe, a shop, a flat, a meeting. Props: title (the
// place), note (the street), label (how far), value (its rating).
import {app, out, span, glide, land, plain, number, range} from '../../app.js';

export const meta = {duration: 4.5, live: true, opens: true, person: true};
export const defaults = {title: 'North Cafe', note: '12 Canal Street', label: '6 min walk', value: 4.8};
const WAY = [[96, 420], [96, 330], [330, 330], [330, 238], [610, 238]];

export const mount = app(defaults, {beats: [.5, 1.7]}, {name: 'Maps', icon: 'pin', tone: 'day', accent: '#1E9E62', h: 640, note: p => p.label}, (a, p) => (t, c) => {
  a.clip(0, 118, 960, 340, 0, () => {
    a.box(0, 118, 960, 340, 0, '#E9ECE6'); a.box(690, 250, 300, 230, 0, '#CFE3C6'); c.save(); c.strokeStyle = '#BFD9EA'; c.lineWidth = 70; c.beginPath(); c.moveTo(-20, 190); c.bezierCurveTo(200, 110, 330, 170, 480, 100); c.stroke(); c.restore();
    [[96, 118, 96, 460], [330, 118, 330, 460], [610, 118, 610, 460], [860, 118, 860, 460], [0, 330, 960, 330], [0, 238, 960, 238], [0, 420, 960, 420]].forEach(([x0, y0, x1, y1]) => a.line([[x0, y0], [x1, y1]], '#FFFFFF', 26));
    const long = WAY.slice(1).map((e, i) => Math.hypot(e[0] - WAY[i][0], e[1] - WAY[i][1])), all = long.reduce((x, y) => x + y), q = glide(span(t, .5, 1.1)); c.save(); c.setLineDash([all * q, all * 2]); a.line(WAY, a.accent, 15); c.restore(); a.dot(96, 420, 20, '#FFFFFF'); a.dot(96, 420, 13, a.accent);
    const fall = land(span(t, 1.5, .4)); if (fall > 0) { c.save(); c.translate(610, 238 - (1 - fall) * 200); c.scale(4.6, 4.6); c.fillStyle = a.accent; c.fill(new Path2D('M0 0s-8-7.5-8-13.5a8 8 0 0 1 16 0C8-7.5 0 0 0 0z')); c.restore(); a.dot(610, 176 - (1 - fall) * 200, 14, '#FFFFFF'); }
  });
  a.come(out(span(t, 1.7, .4)), () => { a.text(plain(p.title, 24), 48, 520, 64, {w: 700, max: 620}); a.text(plain(p.note, 34), 48, 588, 42, {fill: a.soft, max: 620}); a.icon('star', 756, 520, 52, '#F2B72E', {solid: true}); a.text(number(p.value).toFixed(1), 912, 520, 62, {w: 700, al: 'right'}); });
});
