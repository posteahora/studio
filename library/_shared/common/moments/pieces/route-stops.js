// The shot shrinks to a pin and goes along a route from stop to stop. For a trip, the way of an order, stages of a deal. Props:
// title, items (3 to 5 stops), times (the second of each).
import {moment, list, plain, mix, out, glide, land, span, PI, clamp} from './_kit.js';

export const meta = {duration: 5, live: true, opens: true};
export const defaults = {title: 'From order to keys', items: ['Call', 'Drawing', 'Repair', 'Keys']}, AT = [.7, 1.3, 1.9, 2.5, 2.9];

export const mount = moment(defaults, {beats: AT, leave: 3.4}, (k, p) => {
  const {C} = k, stops = list(p.items, 5, defaults.items).map(s => plain(s, 14)).filter(Boolean), n = Math.max(2, stops.length), y = i => 560 + i * 800 / (n - 1), side = i => i % 2 ? 720 : 360;
  const spot = q => { const i = Math.min(n - 2, Math.floor(q)), f = q - i, e = f * f * (3 - 2 * f); return [mix(side(i), side(i + 1), e), mix(y(i), y(i + 1), f)]; };
  return t => ({back(c) {
    const q = glide(span(t, .05, .6)) * (1 - glide(span(t, 3.4, .55))), a = out(span(t, .35, .3)) * (1 - out(span(t, 3.25, .2))), done = clamp(stops.slice(1).reduce((s, _, i) => s + glide(span(t, AT[i + 1] - .25, .5)), 0), 0, n - 1);
    k.box(c, 0, 0, 1080, 1920, C.dark); c.globalAlpha = a; k.text(c, plain(p.title, 28), 70, 350, 130, C.light, 'left', 940);
    const road = (to, colour, wide) => { c.beginPath(); for (let i = 0; i <= 80; i++) c.lineTo(...spot(to * i / 80)); c.strokeStyle = colour; c.lineWidth = wide; c.lineCap = c.lineJoin = 'round'; c.stroke(); }; road(n - 1, C.grey, 34); if (done > 0) road(done, C.main, 34);
    stops.forEach((stop, i) => { const on = done >= i - .05, x = side(i); c.fillStyle = on ? C.main : C.mute; c.beginPath(); c.arc(x, y(i), 34, 0, 2 * PI); c.fill(); c.fillStyle = C.dark; c.beginPath(); c.arc(x, y(i), 13, 0, 2 * PI); c.fill(); const right = i % 2, z = 112; c.globalAlpha = a * (on ? 1 : .5); k.text(c, stop, right ? x - 178 : x + 178, y(i) + k.sizeFor(z) * k.cap / 2, z, C.light, right ? 'right' : 'left', 480); c.globalAlpha = a; });
    c.globalAlpha = 1; const [x, yy] = spot(done), r = mix(1130, 124, q), cx = mix(540, x, q), cy = mix(960, yy, q), w = mix(1080, 270, q), h = mix(1920, 270, q); c.save(); if (q > .02) { c.fillStyle = C.light; c.beginPath(); c.arc(cx, cy, r + 12, 0, 2 * PI); c.fill(); } c.beginPath(); c.arc(cx, cy, r, 0, 2 * PI); c.clip(); k.lv(cx - w / 2, cy - h / 2, w, h); c.restore();
  }});
});
