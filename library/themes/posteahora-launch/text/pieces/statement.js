// The one thought of the video as two halves set against each other: "You talk. The studio edits." Once a video.
// Props: first (who, what they do), second (the same for the other one), was (look cutout only: the old way, crossed out).
// times: when the first and the second half are said.
import {film} from '../../film.js';

export const meta = {duration: 3.4, live: true};
export const defaults = {first: ['You', 'talk.'], second: ['The studio', 'edits.'], was: ['I', 'edit']};

export const mount = film(defaults, {
  talk: {
    draw: ({ground, field, pop, up, bub, g, R, T, ink, hi, V, L, D, WH, part, snap, mix}, {first, second}, t) => {
      const heavy = a => Math.round(mix(300, 900, Math.sin(part(t, a, .55) * Math.PI / 2)) / 20) * 20, big = snap(part(t, 1.25, .5)), talking = t > .6 && t < 1.25;
      return ground(field.g) + pop(t, .05, 40, 330, bub(22, 72, 316, 216, WH, {t: 'bl', r: 80}), .5) + up(t, .3, T(180, 166, first[0], 86, D, {w: heavy(.3), a: 'middle', fit: 270})) + up(t, .55, T(180, 246, first[1], 78, V, {w: heavy(.55), a: 'middle', fit: 270}))
        + (talking ? [0, 1, 2, 3, 4].map(i => { const h = 12 + Math.abs(Math.sin(t * 9 + i * 1.3)) * 34; return R(254 + i * 14, 322 - h / 2, 8, h, 4, hi(field.g)); }).join('') : '') + (t > 1.25 ? g(`translate(${320 * (1 - big)} ${300 * (1 - big)})`, bub(22, 352, 316, 216, L, {t: 'br', r: 80})) : '')
        + up(t, 1.5, T(180, 446, second[0], 56, ink(D, L), {w: heavy(1.5), a: 'middle', fit: 270})) + up(t, 1.8, T(180, 526, second[1], 80, ink(D, L), {w: heavy(1.8), a: 'middle', fit: 270}));
    },
    beats: [.3, 1.4],
  },
  bolt: {
    draw: ({ground, field, G, T, g, cut, shake, bolt, seen, on, hi, D, part, snap, mix}, {first, second}, t) => {
      const back = seen(D), j = shake(t, 1.2), fall = mix(360, 0, snap(part(t, 1.15, .35)));
      return ground(field.g) + (t > 1.15 ? G([[0, 364], [150, 300], [126, 352], [264, 288], [244, 340], [360, 290], [360, 640], [0, 640]].map(([x, y]) => [x, y + fall]), field.g === D ? back : seen(D)) : '')
        + g(`translate(${j} 0)`, cut(t, .15, 190, 90, T(28, 190, first[0], 116, on(field.g), {w: 900, fit: 304})) + cut(t, .45, 268, 70, T(28, 268, first[1], 84, on(field.g), {fit: 300}))) + g(`translate(${-j} 0)`, cut(t, 1.4, 468, 60, T(28, 468, second[0], 66, on(D), {fit: 300})) + cut(t, 1.65, 556, 80, T(28, 556, second[1], 96, hi(D), {fit: 300})))
        + (t > 1.15 ? bolt(306, 348, mix(700, 130, snap(part(t, 1.15, .4))), hi(D), -8) : '');
    },
    beats: [.15, 1.2],
  },
  ui: {
    draw: ({ground, night, up, clip, g, R, T, cursor, on, V, L, part, soft, snap, glide}, {first, second}, t) => {
      const back = night.g, roll = (y, word, a, d, bar, size) => { const q = snap(part(t, a, d)); return clip(R(0, y - 74, 360, 104, 0, '#000'), T(28, y + (1 - q) * 96, word, size, on(bar), {fit: 304})); }, come = glide(part(t, 2.1, .35));
      return ground(back) + up(t, .05, T(28, 136, first[0], 80, on(back), {w: 900, fit: 304})) + R(0, 162, 360 * soft(part(t, .15, .3)), 104, 0, V === back ? L : V) + (t > .3 ? roll(236, first[1], .35, .6, V === back ? L : V, 76) : '')
        + up(t, 1.35, T(28, 388, second[0], 70, on(back), {fit: 304})) + R(0, 414, 360 * soft(part(t, 1.45, .3)), 112, 0, L) + (t > 1.55 ? roll(492, second[1], 1.6, .6, L, 86) : '') + (t > 2.1 ? g(`translate(${60 * (1 - come)} ${50 * (1 - come)})`, cursor(300, 500, 2), part(t, 2.1, .15)) : '');
    },
    beats: [.1, 1.35],
  },
  cutout: {
    draw: ({ground, field, drop, up, rot, torn, T, draw, sow, on, hi, ink, V, L, D, WH, part, glide}, {first, second, was}, t) => {
      sow(8); const old = torn(26, 166, 190, 92, WH), who = torn(20, 152, 308, 92, L), what = torn(116, 262, 214, 92, WH), you = torn(26, 396, 308, 120, D), line = glide(part(t, .8, .35));
      return ground(field.g) + drop(t, .1, 120, 212, -8, rot(-3, 120, 212, old + T(46, 238, was[0], 78, D, {w: 900, fit: 150}))) + up(t, .35, T(28, 344, was[1], 92, on(field.g), {ls: 0, fit: 304})) + draw('M40 226C90 206 150 196 210 184M50 182C100 202 150 224 204 244', D === field.g ? L : D, 11, line)
        + drop(t, 1.25, 180, 198, 9, rot(-2, 180, 198, who + T(174, 218, second[0], 56, ink(D, L), {w: 900, a: 'middle', fit: 272}))) + drop(t, 1.55, 224, 308, 12, rot(3, 224, 308, what + T(223, 330, second[1], 66, V, {w: 900, a: 'middle', fit: 182}))) + draw('M30 374C110 362 220 366 316 372', hi(field.g), 9, glide(part(t, 1.85, .3)))
        + drop(t, 2.05, 180, 456, -7, rot(3, 180, 446, you + T(180, 474, first.join(' '), 62, on(D), {w: 900, a: 'middle', fit: 270})));
    },
    beats: [2.05, 1.25],
  },
});
