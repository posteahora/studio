// Three reasons, one after the other, each in its own third of the frame. For "it is free, open and yours".
// Props: items (three, one to three words each). times: when each one is said.
import {film} from '../../film.js';

export const meta = {duration: 3.4, live: true};
export const defaults = {items: ['Free', 'Open source', 'On your computer']};

export const mount = film(defaults, {
  talk: {
    draw: ({ground, night, pop, bub, g, T, on, V, L, WH, part, soft, mix}, {items}, t) => ground(night.g) + [[22, 62, 316, 166, L, 'bl', .1, 84], [22, 250, 316, 136, V, 'br', .6, 56], [22, 410, 316, 166, WH, 'bl', 1.1, 60]].map(([x, y, w, h, c, tail, a, size], i) => {
      const px = tail === 'bl' ? 40 : 320, sway = 3 * (1 - part(t, a + .3, .7)) * Math.sin((t - a) * 9);
      return g(`rotate(${sway} ${px} ${y + h})`, pop(t, a, px, y + h, bub(x, y, w, h, c, {t: tail, r: h * .44}) + T(180, y + h / 2 + size * .34, items[i], size, on(c), {a: 'middle', w: Math.round(mix(400, 900, soft(part(t, a + .1, .5))) / 20) * 20, fit: w - 52}), .45));
    }).join(''),
    beats: [.1, .6, 1.1],
  },
  bolt: {
    draw: ({ground, night, G, T, g, cut, on, V, W, L, D, part, snap}, {items}, t) => {
      const at = [0, .6, 1.1], i = t < .6 ? 0 : t < 1.1 ? 1 : t < 1.6 ? 2 : 3, backs = [V, D, W];
      if (i < 3) { const u = snap(part(t, at[i], .22)), w = 420 * u; return ground(i ? backs[i - 1] : night.g) + G([[0, 0], [w, 0], [w - 40, 300], [w + 6, 284], [w - 60, 640], [0, 640]], backs[i]) + cut(t, at[i] + .04, 354, 90, T(180, 354, items[i], 120, i === 2 ? V : on(backs[i]), {w: 900, a: 'middle', fit: 316})); }
      return ground(night.g) + [[V, [[0, 0], [360, 0], [360, 186], [238, 222], [256, 184], [0, 240]], 148, 92], [D, [[0, 240], [256, 184], [238, 222], [360, 186], [360, 392], [238, 430], [256, 392], [0, 448]], 350, 60], [L, [[0, 448], [256, 392], [238, 430], [360, 392], [360, 640], [0, 640]], 560, 66]]
        .map(([c, shape, y, size], j) => g(`translate(${(j % 2 ? 1 : -1) * 400 * (1 - snap(part(t, 1.6 + j * .07, .32)))} 0)`, G(shape, c) + T(28, y, items[j], size, on(c), {w: 900, fit: 304}))).join('');
    },
    beats: [.1, .6, 1.1],
  },
  ui: {
    draw: ({ground, night, R, T, clip, select, cursor, span, on, grey, V, L, D, WH, part, glide}, {items}, t) => {
      const row = (y, s, way, size, speed) => { const w = span(s, size, {w: 900, ls: 0}) + 34, x0 = (way * t * speed % w + w) % w - w; return R(0, y, 360, 120, 0, grey(.08)) + clip(R(0, y, 360, 120, 0, D), Array.from({length: Math.min(12, Math.ceil(360 / w) + 2)}, (_, i) => T(x0 + i * w, y + 60 + size * .34, s, size, on(D), {w: 900, ls: 0, fit: 2000, more: 'opacity=".34"'})).join('')); };
      const pick = (y, a, s, c, size) => { const q = glide(part(t, a, .35)), w = 324 * q; return q <= 0 ? '' : R(18, y + 7, w, 106, 0, c) + clip(R(18, y + 7, w, 106, 0, D), T(180, y + 60 + size * .34, s, size, on(c), {w: 900, a: 'middle', fit: 292})) + select(18, y + 7, w, 106, c === V ? L : V) + (q < 1 ? cursor(18 + w, y + 113, 1.8) : ''); };
      return ground(night.g) + row(92, items[0], 1, 76, 90) + row(256, items[1], -1, 70, 110) + row(420, items[2], 1, 70, 90) + pick(92, .35, items[0], L, 84) + pick(256, .95, items[1], V, 60) + pick(420, 1.55, items[2], WH, 60);
    },
    beats: [.35, .95, 1.55],
  },
  cutout: {
    draw: ({ground, paper, g, rot, torn, drop, draw, shake, sow, R, T, on, V, L, D, part, snap, glide, mix}, {items}, t) => {
      sow(61); const second = torn(30, 330, 300, 92, L), third = torn(44, 452, 272, 92, D), q = snap(part(t, .35, .2));
      const stamp = rot(-9, 180, 196, R(34, 124, 292, 138, 14, 'none', `stroke="${paper.g === V ? paper.i : V}" stroke-width="11"`) + T(180, 226, items[0].toUpperCase(), 92, paper.g === V ? paper.i : V, {w: 900, a: 'middle', fit: 256, ls: 0}));
      return ground(paper.g) + g(`translate(${shake(t, .5) * .7} 0)`, (q > 0 ? g(`translate(180 196) scale(${mix(2.4, 1, q)}) translate(-180 -196)`, stamp, Math.min(1, q * 1.4)) : '') + drop(t, 1, 180, 376, -8, rot(2, 180, 376, second + T(180, 393, items[1], 46, on(L), {a: 'middle', fit: 258}))) + drop(t, 1.45, 180, 498, 8, rot(-2, 180, 498, third + T(180, 515, items[2], 46, on(D), {a: 'middle', fit: 232}))))
        + draw('M60 572C140 556 240 560 304 568', paper.a, 9, glide(part(t, 1.85, .35)));
    },
    beats: [.4, 1, 1.45],
  },
});
