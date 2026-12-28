// It took hours, now it takes minutes. Props: before, after ("3 hours", "10 min"), question (look talk).
// times: when the old time and the new one are said.
import {film} from '../../film.js';

export const meta = {duration: 3.2, live: true};
export const defaults = {before: '3 hours', after: '10 min', question: 'How long does it take?'};

export const mount = film(defaults, {
  talk: {
    draw: ({pop, raised, bub, T, O, g, on, land, grey, part, V, L, WH}, {question, after}, t) => pop(t, .02, 300, 520, raised(bub(114, 400, 212, 50, V, {t: 'br', r: 23}) + T(220, 433, question, 22, on(V), {a: 'middle', w: 600, fit: 178})))
      + (t <= .5 ? '' : pop(t, .5, 50, 526, raised(t < 1.15 ? bub(36, 466, 92, 48, WH, {t: 'bl', r: 23}) + [0, 1, 2].map(i => O(62 + i * 20, 490 - 5 * Math.max(0, Math.sin(t * 12 - i)), 5.5, grey(.5))).join('') : g(`translate(40 520) scale(${land(part(t, 1.15, .35)) * .35 + .65}) translate(-40 -520)`, bub(36, 458, 170, 60, L, {t: 'bl', r: 28}) + T(121, 502, after, 42, on(L), {a: 'middle', w: 900, fit: 140}))))),
    beats: [.02, 1.15],
  },
  bolt: {
    draw: ({come, pop, raised, g, G, T, poly, slanted, draw, on, hi, part, snap, soft, L, D}, {before, after}, t) => {
      const crack = [[196, 390], [160, 470], [192, 462], [156, 540]], q = snap(part(t, .8, .4)), plate = (s, back, ink) => G(slanted(76, 410, 208, 110, 20), back) + T(180, 488, s, 72, ink, {a: 'middle', w: 900, fit: 164}), old = plate(before, D, hi(D));
      return come(t, 0, 0, 170, (t > .85 ? pop(t, .85, 180, 465, raised(plate(after, L, on(L)))) : '') + (q >= 1 ? '' : q <= 0 ? raised(old) : g(`translate(${-190 * q} ${60 * q}) rotate(${-24 * q} 120 470)`, poly([[20, 390], ...crack, [20, 540]], old), 1 - q) + g(`translate(${190 * q} ${60 * q}) rotate(${24 * q} 240 470)`, poly([...crack, [340, 540], [340, 390]], old), 1 - q)) + (t > .62 && t < 1 ? g('', draw('M' + crack.map(p => p.join(' ')).join('L'), L, 9, soft(part(t, .62, .18))), 1 - part(t, .85, .14)) : ''));
    },
    beats: [.05, .8],
  },
  ui: {
    draw: ({come, raised, R, T, clip, cursor, on, hi, grey, part, glide, mix, V, L, D, WH}, {before, after}, t) => {
      const q = glide(part(t, .6, .9)), w = mix(284, 86, q), done = q > .97, back = done ? L : V;
      return come(t, 0, 0, 150, raised(R(24, 404, 312, 128, 20, D) + Array.from({length: 13}, (_, i) => R(38 + i * 23.6, 416, 2, i % 4 ? 6 : 12, 0, grey(.55))).join('') + R(38, 440, 284, 48, 9, grey(.2)) + R(38, 440, w, 48, 9, back) + clip(R(38, 440, w, 48, 9, V), Array.from({length: 30}, (_, i) => { const h = 6 + 22 * Math.abs(Math.sin(i * 1.7)); return R(48 + i * 10, 464 - h / 2, 4, h, 2, on(back), 'opacity=".55"'); }).join('')) + R(38 + w - 9, 440, 9, 48, 4, WH)
        + T(38, 520, done ? after : before, 24, done ? hi(D) : grey(.75), {fit: 270})) + cursor(38 + w - 6, 466, 1.8));
    },
    beats: [.05, .6],
  },
  cutout: {
    draw: ({drop, rot, raised, sow, torn, T, draw, on, part, soft, V, L, D, WH}, {before, after}, t) => { sow(61); return drop(t, .05, 120, 450, 14, rot(-5, 120, 450, raised(torn(42, 414, 156, 70, WH, {edge: false}), .1) + T(120, 464, before, 38, D, {a: 'middle', fit: 132}))) + draw('M46 470C90 440 150 462 198 432M52 440C100 462 150 440 196 468', V, 8, soft(part(t, .6, .35))) + drop(t, 1.05, 238, 496, 14, rot(6, 238, 496, torn(158, 458, 166, 74, L) + T(241, 511, after, 44, on(L), {a: 'middle', w: 900, fit: 140}))); },
    beats: [.05, 1.05],
  },
}, {over: true, lift: 30});
