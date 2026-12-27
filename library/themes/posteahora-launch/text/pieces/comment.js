// The ask at the end, over the person: "Comment VIDEO". Use it only where a comment really brings something.
// Props: say ("Comment"), word (the word to write), box and sent (look ui: the name of the field, "Sent"). times: when the ask
// and the word are said.
import {film} from '../../film.js';

export const meta = {duration: 3.4, live: true};
export const defaults = {say: 'Comment', word: 'VIDEO', box: 'Comments', sent: 'Sent'};

export const mount = film(defaults, {
  talk: {
    draw: ({pop, bub, rot, g, T, typed, on, V, L, D, WH, part, soft}, {say, word}, t) => pop(t, .1, 38, 482, bub(24, 416, 196, 58, WH, {t: 'bl', r: 28}) + T(122, 455, say, 34, D, {w: 700, a: 'middle', fit: 150})) + pop(t, .55, 322, 584, rot(-2, 200, 530, bub(60, 486, 272, 92, L, {t: 'br', r: 44}) + T(196, 554, typed(word, t, .75, .45), 70, on(L), {w: 900, a: 'middle', of: word, fit: 220})))
      + [[262, 440, V, 1.35], [300, 392, WH, 1.75], [36, 392, V, 1.95]].map(([x, y, c, a], i) => pop(t, a, x, y + 18, g(`translate(0 ${-26 * soft(part(t, a, 1.2))})`, bub(x - 34, y - 14, 68, 28, c, {t: i % 2 ? 'bl' : 'br', r: 13}) + T(x, y + 6, word, 17, on(c), {a: 'middle', ls: 0, fit: 56})), .35)).join(''),
    beats: [.1, .6],
  },
  bolt: {
    draw: ({slide, shard, letters, bolt, g, T, on, hi, V, D, part, snap, mix}, {say, word}, t) => {
      const come = 380 * (1 - snap(part(t, .35, .4)));
      return slide(t, .15, -380, shard(26, 424, 206, 56, D) + T(46, 463, say, 36, on(D), {w: 700, fit: 160})) + g(`translate(${come} 0)`, shard(26, 486, 306, 92, V)) + letters(word, 54, 74, 250, (c, x, i, w, size) => { const z = part(t, 1.1 + i * .11, .3); return g(`translate(${come} ${-9 * Math.sin(z * Math.PI)})`, T(x, 558, c, size, z > .1 ? hi(V) : on(V), {w: 900, a: 'middle', ls: 0, fit: 200})) + (z > 0 && z < 1 ? bolt(x, mix(420, 500, z), 90, hi(V), -6) : ''); }, {w: 900, ls: 0});
    },
    beats: [.15, .45],
  },
  ui: {
    draw: ({g, R, O, T, M, P, typed, span, check, cursor, on, hi, ink, grey, V, L, D, WH, part, snap, glide}, {say, word, box, sent}, t) => {
      const come = snap(part(t, .05, .4)), press = Math.sin(part(t, 1.6, .25) * Math.PI), done = part(t, 1.75, .25) > .5, near = glide(part(t, 1.15, .4)), size = Math.min(56, 56 * 176 / Math.max(1, span(word, 56, {w: 900, ls: 0})));
      return g(`translate(0 ${240 * (1 - come)})`, R(20, 416, 320, 166, 30, D) + T(42, 462, say, 34, on(D), {w: 700, fit: 150}) + M(318, 460, done ? sent : box, 15, done ? hi(D) : grey(.6), {a: 'end', fit: 110}) + R(36, 482, 288, 82, 41, WH) + T(62, 543, typed(word, t, .6, .6), 56, V, {w: 900, ls: 0, of: word, fit: 176}) + (t < 1.65 && Math.sin(t * 12) > -.3 ? R(65 + span(typed(word, t, .6, .6), size, {w: 900, ls: 0}), 500, 5, 46, 2.5, D) : '')
        + g(`translate(283 523) scale(${1 - .16 * press})`, O(0, 0, 31, done ? L : V) + (done ? check(-1, 1, 27, ink(D, L), .2) : P('M0 14V-13M-12 -2L0 -14L12 -2', 'none', `stroke="${ink(L, V)}" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"`)))) + (t > 1.15 ? g(`translate(${50 * (1 - near)} ${70 * (1 - near)})`, cursor(292, 532, 2 - .3 * press), part(t, 1.15, .15)) : '');
    },
    beats: [.05, .6],
  },
  cutout: {
    draw: ({drop, rot, torn, ransom, draw, sow, T, L, D, WH, part, glide}, {say, word}, t) => { sow(12); const slip = torn(28, 412, 184, 54, WH, {edge: false}); return drop(t, .1, 120, 440, -9, rot(-3, 120, 440, slip + T(120, 451, say, 34, D, {w: 700, a: 'middle', fit: 146}))) + ransom(t, .55, word, 52, 524, 72, 4, 270, .1) + draw('M232 432C282 428 306 446 304 474M290 462L304 478L320 464', L, 8, glide(part(t, 1.3, .35))) + draw('M50 584C130 570 240 572 314 580', L, 9, glide(part(t, 1.6, .4))); },
    beats: [.1, .55],
  },
}, {over: true, lift: 48});
