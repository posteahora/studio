// It grows: followers, views, orders. Only with a figure the person says, never an invented one.
// Props: to (the figure reached, "48,200"), gain (how much more, "+320%", looks ui and cutout). times: when the rise starts, when the figure is said.
import {film} from '../../film.js';

export const meta = {duration: 3.2, live: true, wraps: true};
export const defaults = {to: '48,200', gain: '+320%'};

export const mount = film(defaults, {
  talk: {
    draw: ({pop, raised, bub, T, P, g, count, on, part, glide, mix, V, L, WH}, {to}, t) => {
      const q = glide(part(t, .2, 1.5)), w = mix(92, 250, q), h = mix(52, 118, q), x = 180 - w / 2, y = 528 - h, back = q > .55 ? L : WH;
      return ['', pop(t, .02, x + 20, 528, raised(bub(x, y, w, h, back, {t: 'bl', r: h * .42})) + T(180, y + h * .66, count(to, q), h * .52, on(back), {a: 'middle', w: 900, of: to, fit: w * .8})) + [0, 1, 2, 3, 4].map(i => { const u = (t * .8 + i * .23) % 1; return t < .5 ? '' : g(`translate(${290 + 14 * Math.sin(i * 2 + u * 4)} ${mix(430, 150, u)}) scale(${.5 + .3 * (i % 2)})`, P('M0 12C-30 -8 -14 -30 0 -14C14 -30 30 -8 0 12Z', i % 2 ? V : L), Math.sin(u * 3.14)); }).join('')];
    },
    beats: [.02, .2],
  },
  bolt: {
    draw: ({g, G, P, T, come, count, hi, ink, part, glide, L, D}, {to}, t) => {
      const way = [[-20, 330], [58, 206], [92, 238], [204, 84], [236, 112], [330, 52]], steps = way.slice(1).map((p, i) => Math.hypot(p[0] - way[i][0], p[1] - way[i][1])); let left = glide(part(t, .05, .95)) * steps.reduce((a, b) => a + b, 0), i = 0; while (i < steps.length - 1 && left > steps[i]) left -= steps[i++];
      const u = left / steps[i], tip = [0, 1].map(k => way[i][k] + (way[i + 1][k] - way[i][k]) * u), turn = Math.atan2(way[i + 1][1] - way[i][1], way[i + 1][0] - way[i][0]) * 57.3;
      return [t < .05 ? '' : P('M' + [...way.slice(0, i + 1), tip].map(p => p.join(' ')).join('L'), 'none', `stroke="${L}" stroke-width="14" stroke-linejoin="miter" stroke-miterlimit="8"`) + g(`translate(${tip[0]} ${tip[1]}) rotate(${turn})`, G([[-6, -23], [34, 0], [-6, 23]], L)), come(t, .5, 0, 120, G([[54, 424], [318, 410], [304, 496], [40, 508]], D) + T(178, 484, count(to, glide(part(t, .5, 1.2))), 60, ink(hi(D), D), {a: 'middle', w: 900, of: to, fit: 224}))];
    },
    beats: [.05, .5],
  },
  ui: {
    draw: ({R, T, come, raised, cursor, hi, land, part, glide, V, L, D, WH}, {gain}, t) => {
      const high = [70, 110, 96, 160, 214], pull = glide(part(t, 1.1, .7)), top = 366 - high[4] - 60 * pull;
      return [R(0, 366, 360, 4, 0, WH) + high.map((h, i) => { const now = (i === 4 ? h + 60 * pull : h) * Math.max(0, land(part(t, .1 + i * .12, .4))); return R(10 + i * 70, 366 - now, 58, now, 8, i === 4 ? L : V); }).join('') + (t > .9 ? R(288, top - 5, 62, 10, 5, WH) + cursor(318, top, 1.8) : ''), come(t, 1.5, 0, 60, raised(R(186, 402, 150, 54, 14, D) + T(261, 440, gain, 30, hi(D), {a: 'middle', fit: 130})))];
    },
    beats: [.1, 1.1],
  },
  cutout: {
    draw: ({g, sow, torn, come, P, drop, rot, raised, T, on, snap, part, V, V3, L}, {gain}, t) => { sow(18); return [[70, 120, 190, 262].map((h, i) => { const q = snap(part(t, .05 + i * .18, .35)); return q <= 0 ? '' : g(`translate(0 ${(h + 40) * (1 - q)})`, torn(6 + i * 92, 390 - h, 68, h + 30, [V3, V, L, V][i])); }).join('') + come(t, .95, 0, 90, P('M319 350V200M300 222L319 200L338 222', 'none', `stroke="${L}" stroke-width="11" stroke-linecap="round" stroke-linejoin="round"`), .4),
      drop(t, 1.15, 180, 470, 14, rot(-3, 180, 470, raised(torn(76, 432, 208, 78, L)) + T(180, 489, gain, 52, on(L), {a: 'middle', w: 900, fit: 180})))]; },
    beats: [.05, 1.15],
  },
}, {over: true, around: true, lift: 30});
