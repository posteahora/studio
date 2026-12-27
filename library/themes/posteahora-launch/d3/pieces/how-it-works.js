// The way from the start to the result, in four steps: how the studio works, how an order goes, what happens on the first visit.
// Props: title (one or two lines), steps (four, one to three words), chat (four short lines said in turn, look talk), again
// (one line under them), images (look ui: what goes in, what comes out). times: when each step is said.
import {heading} from '../../charts.js';
import {film, halves} from '../../film.js';

export const meta = {duration: 3.8, opens: true};
export const defaults = {title: ['How it works', ''], steps: ['Your clip', 'The plan', 'Your yes', 'The video'], chat: ['Here is my clip', 'This is the plan', 'Change the end', 'Done, 6 scenes'], again: 'as often as you like'};

export const mount = film(defaults, {
  talk: {
    draw: (k, p, t) => {
      const {ground, night: N, pop, bub, T, M, draw, come, on, part, soft, V3, WH} = k, top = p.title[1] ? 172 : 138, step = p.title[1] ? 94 : 102, end = top + step * 3 + 74;
      return ground(N.g) + heading(k, t, p.title, N.i) + p.chat.map((said, i) => { const me = i % 2 === 0, x = me ? 74 : 28, y = top + i * step, back = me ? N.a : WH; return pop(t, .15 + i * .42, me ? 330 : 30, y + 74, bub(x, y, 258, 70, back, {t: me ? 'br' : 'bl', r: 32}) + T(x + 129, y + 45, said, 28, on(back), {a: 'middle', w: 700, fit: 216})); }).join('')
        + (p.again ? draw(`M22 ${end + 2}C0 ${end - 78} 0 ${top + 190} 13 ${top + 132}M5 ${top + 146}L13 ${top + 130}L24 ${top + 144}`, V3, 7, soft(part(t, 1.75, .5))) + come(t, 1.9, 0, 20, M(62, end + 46, p.again, 17, k.hi(N.g) === V3 ? V3 : N.i, {fit: 270})) : '');
    },
    beats: [.15, .57, .99, 1.41],
  },
  bolt: {
    draw: (k, p, t) => {
      const {ground, field: F, draw, pop, G, slanted, T, bolt, on, part, soft, glide, WH} = k, top = p.title[1] ? 40 : 0, places = [[88, 196 + top], [262, 286 + top * .7], [100, 388 + top * .4], [262, 492]], q = part(t, .2, 1.5) * 3, colours = [F.o, WH, F.o, F.a];
      return ground(F.g) + heading(k, t, p.title, F.i) + places.slice(1).map((b, i) => draw(`M${places[i].join(' ')}L${b.join(' ')}`, F.a, 10, soft(part(q, i, 1)))).join('') + places.map(([x, y], i) => pop(t, .12 + i * .5, x, y, G(slanted(x - 72, y - 34, 144, 68, 14), colours[i]) + T(x, y + 10, p.steps[i], 29, on(colours[i]), {a: 'middle', fit: 112}))).join('') + pop(t, 1.95, 326, 452, bolt(330, 446, 60, WH));
    },
    beats: [.12, .62, 1.12, 1.62],
  },
  ui: {
    draw: (k, p, t) => {
      const {ground, night: N, R, O, M, pop, draw, raised, card, play, part, soft, on, grey, V3, L, D} = k, y0 = p.title[1] ? 26 : 0, boxes = [[28, 140 + y0], [186, 214 + y0 * .8], [28, 346 + y0 * .6], [186, 428]], mid = ([x, y]) => [x + 73, y + 56], panel = grey(.17);
      const join = (a, b, u, down) => draw(`M${a.join(' ')}C${down ? `${a[0]} ${a[1] + 60} ${b[0]} ${b[1] - 60}` : `${a[0] + 50} ${a[1]} ${b[0] - 50} ${b[1]}`} ${b.join(' ')}`, N.a, 5, u), inside = [
        ([x, y]) => card(0, x + 12, y + 40, 122, 62, 8), ([x, y]) => [0, 1, 2].map(j => R(x + 12, y + 42 + j * 21, 36, 16, 4, V3) + R(x + 56, y + 46 + j * 21, [70, 50, 62][j], 8, 4, grey(.55))).join(''), ([x, y]) => R(x + 34, y + 50, 78, 40, 20, N.a) + O(x + 92, y + 70, 16, on(N.a) === D ? D : N.g), ([x, y]) => card(1, x + 48, y + 36, 50, 70, 7, 3, L) + play(x + 73, y + 71, 13, k.WH, k.ink(k.V, k.WH))];
      return ground(N.g) + `<g opacity=".5">${Array.from({length: 96}, (_, i) => O(24 + i % 8 * 45, 130 + Math.floor(i / 8) * 40, 1.6, grey(.55))).join('')}</g>` + heading(k, t, p.title, N.i) + join([boxes[0][0] + 146, boxes[0][1] + 64], [186, boxes[1][1] + 60], soft(part(t, .6, .3))) + join([mid(boxes[1])[0], boxes[1][1] + 112], [mid(boxes[2])[0], boxes[2][1]], soft(part(t, 1.05, .3)), true) + join([174, boxes[2][1] + 64], [186, boxes[3][1] + 60], soft(part(t, 1.5, .3)))
        + boxes.map(([x, y], i) => { const back = i === 3 ? N.a : N.o; return pop(t, .15 + i * .45, x + 73, y + 56, raised(R(x, y, 146, 112, 16, panel) + R(x, y, 146, 30, 12, back) + R(x, y + 18, 146, 12, 0, back) + M(x + 12, y + 21, p.steps[i], 15, on(back), {w: 800, fit: 122})) + inside[i]([x, y])); }).join('');
    },
    beats: [.15, .6, 1.05, 1.5],
  },
  cutout: {
    draw: (k, p, t) => {
      const {ground, paper: P, O, T, sow, drop, rot, torn, draw, part, soft, on, shadow, V, V3, L, WH} = k, places = [[92, 210, -5], [262, 268, 4], [96, 380, 3], [256, 462, -4]].map(([x, y, r]) => [x, y + (p.title[1] ? 14 : 0), r]); sow(72);
      return ground(P.g) + heading(k, t, p.title, P.i) + places.slice(1).map(([x, y], i) => { const [a, b] = places[i]; return draw(`M${a} ${b - 34}Q${(a + x) / 2} ${(b + y) / 2 + 20} ${x} ${y - 34}`, P.o, 4.5, soft(part(t, .5 + i * .42, .35))); }).join('')
        + places.map(([x, y, r], i) => { const back = i % 2 ? L : V3, [first, second] = halves(p.steps[i]), two = first !== ''; return drop(t, .12 + i * .42, x, y, 14, rot(r, x, y, torn(x - 68, y - 46, 136, 100, back) + (two ? T(x, y, first, 28, on(back), {a: 'middle', fit: 112}) + T(x, y + 32, second, 28, on(back), {a: 'middle', fit: 112}) : T(x, y + 16, second, 30, on(back), {a: 'middle', fit: 112})))) + (t > .25 + i * .42 ? O(x + 2, y - 30, 9, shadow, 'opacity=".3"') + O(x, y - 34, 9, V) + O(x - 3, y - 37, 3, WH) : ''); }).join('') + draw('M206 540C240 552 282 550 312 532', P.a, 7, soft(part(t, 1.75, .3)));
    },
    beats: [.12, .54, .96, 1.38],
  },
});
