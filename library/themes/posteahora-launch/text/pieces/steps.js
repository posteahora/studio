// Three steps, each as large as a third of the frame, one at a time as they are said. For "it takes three steps".
// Props: steps (three, two to four words each). times: when each step is said.
import {film, halves} from '../../film.js';

export const meta = {duration: 3.4, live: true};
export const defaults = {steps: ['Open Claude Code', 'Ask to install the studio', 'Drop your clip']};

export const mount = film(defaults, {
  talk: {
    draw: ({ground, paper, pop, g, bub, O, T, ink, on, V, L, D, part, glide, mix}, {steps}, t) => {
      const at = [.1, .9, 1.7];
      return ground(paper.g) + steps.map((step, i) => {
        const a = at[i], [one, two] = halves(step), c = [V, D, L][i], words = on(c), left = i % 2 === 0; if (t <= a) return '';
        if (i === 2) return pop(t, a, 320, 560, bub(24, 300, 312, 230, c, {t: 'br', r: 74}) + O(76, 356, 28, D) + T(76, 370, 3, 40, on(D), {w: 900, a: 'middle', fit: 60}) + T(52, 438, one, 58, words, {fit: 250}) + T(52, 498, two, 58, words, {fit: 250}));
        const q = glide(part(t, at[i + 1] - .05, .35)), y = mix(300, [90, 176][i], q), h = mix(200, 66, q), x = left ? 24 : mix(24, 52, q), w = mix(312, 284, q);
        return pop(t, a, left ? 40 : 320, y + h, bub(x, y, w, h, c, {t: left ? 'bl' : 'br', r: h * .38}) + O(x + mix(50, 34, q), y + mix(52, 33, q), mix(26, 19, q), L) + T(x + mix(50, 34, q), y + mix(65, 43, q), i + 1, mix(38, 27, q), ink(D, L), {w: 900, a: 'middle', fit: 60})
          + (q < .5 ? g('', T(x + 28, y + 128, one, 50, words, {fit: 256}) + T(x + 28, y + 176, two, 50, words, {fit: 256}), 1 - q * 2) : g('', T(x + 66, y + 44, step, 27, words, {w: 700, fit: w - 88}), q * 2 - 1)));
      }).join('');
    },
    beats: [.1, .9, 1.7],
  },
  bolt: {
    draw: ({ground, night, G, T, g, poly, on, grey, V, L, part, snap, glide}, {steps}, t) => ground(night.g) + steps.map((step, i) => {
      const at = [.15, .9, 1.65], y = 50 + i * 184, q = snap(part(t, at[i], .4)), off = i < 2 ? glide(part(t, at[i + 1], .3)) : 0, w = 420 * q, p = [[0, y + 30], [360, y - 6], [360, y + 156], [0, y + 192]], [one, two] = halves(step), c = q > .5 ? on(off > .5 ? V : L) : grey(.55);
      return G(p, grey(.08)) + (q > 0 ? poly(p, G([[0, y - 10], [w, y - 10], [w - 22, y + 88], [w + 4, y + 82], [w - 34, y + 200], [0, y + 200]], L) + G(p, V, `opacity="${off}"`)) : '') + g('skewY(-5.7)', T(22, y + 148, i + 1, 132, c, {w: 900}) + T(118, y + 100, one, 33, c, {w: 700, fit: 220}) + T(118, y + 142, two, 41, c, {fit: 220}));
    }).join(''),
    beats: [.15, .9, 1.65],
  },
  ui: {
    draw: ({ground, field, g, R, O, T, cursor, on, hi, ink, V, L, D, WH, V2, V4, part, soft, glide, mix}, {steps}, t) => {
      const at = [.35, 1.05, 1.75], way = [[300, 430], [286, 112], [286, 290], [286, 468], [300, 520]], now = at.filter(a => t >= a).length, q = glide(part(t, [0, .65, 1.35, 2.05][now], now === 3 ? .4 : .35)), [from, to] = [way[now], way[now + 1]];
      return ground(field.g) + steps.map((step, i) => {
        const y = 58 + i * 178, k = glide(part(t, at[i] + .1, .25)), come = soft(part(t, .03 + i * .08, .3)), press = Math.sin(part(t, at[i], .25) * Math.PI) * 4, [one, two] = halves(step), lit = k > .5;
        return g(`translate(0 ${40 * (1 - come)})`, R(20, y + 10, 320, 154, 32, V2) + g(`translate(0 ${press})`, R(20, y, 320, 154, 32, lit ? WH : V4) + T(44, y + 62, one, 42, lit ? D : on(V4), {w: 700, fit: 178}) + T(44, y + 114, two, 47, lit ? V : on(V4), {fit: 270}) + R(236, y + 26, 80, 44, 22, lit ? L : V2) + O(mix(258, 294, k), y + 48, 17, lit ? ink(D, L) : WH)), come);
      }).join('') + cursor(mix(from[0], to[0], q), mix(from[1], to[1], q), 2);
    },
    beats: [.35, 1.05, 1.75],
  },
  cutout: {
    draw: ({ground, paper, g, rot, torn, T, draw, sow, on, hi, V, L, D, WH, part, soft, glide}, {steps}, t) => ground(paper.g) + steps.map((step, i) => {
      const a = [.15, .85, 1.55][i], y = 60 + i * 180, q = soft(part(t, a, .4)), c = [V, D, L][i], [one, two] = halves(step); sow(40 + i * 9);
      return (q <= 0 ? '' : g(`translate(60 0) scale(${Math.max(.02, q)} 1) translate(-60 0)`, rot([-2, 2, -1.5][i], 190, y + 80, torn(60, y + 16, 274, 132, c) + T(118, y + 76, one, 38, on(c), {w: 700, fit: 200}) + T(118, y + 124, two, 42, on(c), {fit: 200})), Math.min(1, q * 3)))
        + T(62, y + 110, i + 1, 96, V, {w: 900, a: 'middle', fit: 90, more: `stroke="${WH}" stroke-width="16" stroke-linejoin="round" paint-order="stroke" opacity="${part(t, a - .1, .12)}"`}) + draw(`M34 ${y + 34}C96 ${y - 2} 122 ${y + 92} 74 ${y + 124}C26 ${y + 142} -2 ${y + 66} 42 ${y + 30}`, paper.i, 6, glide(part(t, a + .25, .35)));
    }).join(''),
    beats: [.15, .85, 1.55],
  },
});
