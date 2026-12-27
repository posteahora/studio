// A change asked for in words: "make this one shorter", and the scene is shorter while the rest stays. For notes, edits, second rounds.
// Props: chat, ask (two lines), before and after (figures), was, done, foot. times: when the request and the result are said.
import {screen, shift, part, glide} from '../../draw.js';

export const meta = {duration: 3.2, live: true, opens: true, person: true};
export const defaults = {chat: 'Claude Code', ask: ['Make this one', 'shorter'], before: '0:06', after: '0:03', was: 'was 0:06', done: 'Done', foot: 'The other scenes stay as they were'};

export const mount = screen(defaults, {
  talk: {
    draw: ({ground, paper, M, T, face, R, rot, bub, V, L, WH, D, on}, p) => ground(paper.g) + M(28, 88, p.chat, 17, paper.a, {w: 800, fit: 304}) + face(28, 108, 200, 190, {t: 'bl', r: 48}) + R(174, 122, 72, 34, 17, WH) + M(210, 145, p.before, 16, D, {w: 800, a: 'middle', fit: 60})
      + rot(2, 220, 356, bub(82, 316, 256, 82, V, {t: 'br', r: 38}) + T(210, 370, p.ask.join(' '), 34, on(V), {w: 700, a: 'middle', fit: 212}))
      + bub(24, 428, 250, 132, L, {t: 'bl', r: 50}) + T(52, 482, p.done, 36, on(L), {fit: 190}) + T(52, 532, p.after, 46, on(L), {w: 900, fit: 104}) + T(248, 532, p.was, 20, on(L), {w: 600, a: 'end', fit: 84}),
    moves: ['1 up 0', '2-3 pop .1 .4 o=28,320', '4-5 up .4', '6 pop .75 .4 o=br', '7-10 pop 1.35 .4 o=bl'],
    beats: [.75, 1.35],
  },
  bolt: {
    draw: ({ground, field, bolt, M, T, g, clip, G, R, guy, P, W, D}, p) => ground(field.g) + bolt(44, 98, 30, field.a) + M(64, 104, p.chat, 17, field.i, {w: 800, fit: 260}) + T(28, 170, p.ask[0], 58, field.i, {fit: 300}) + T(28, 230, p.ask[1], 58, field.a, {fit: 300})
      + g('translate(0 6)', clip(G([[0, 290], [214, 290], [196, 350], [224, 344], [190, 440], [0, 440]], D), R(0, 280, 230, 170, 0, W) + guy(28, 250, .42)) + G([[222, 290], [360, 290], [360, 440], [200, 440], [234, 340], [206, 346]], D, 'opacity=".28"'))
      + T(28, 526, p.before, 52, field.i, {w: 700, fit: 110, more: 'opacity=".55"'}) + P('M26 508H136', 'none', `stroke="${field.i}" stroke-width="6"`) + T(332, 536, p.after, 86, field.a, {a: 'end', w: 900, fit: 180}) + M(28, 580, p.foot, 16, field.i, {fit: 304}),
    moves: ['1-2 up 0', '3 up .1', '4 up .25', '5 up .3 .3 d=40', '5.1 L .95 .35 d=60 solid', '6 up .45', '7 wipe 1.25 .3', '8 pop 1.45', '9 up 1.75'],
    beats: [.1, 1.25],
  },
  ui: {
    draw: ({ground, night, R, T, M, clip, guy, cursor, pen, V, L, WH, D, grey, on}, p) => { const v = night.o === D ? V : night.o; return ground(night.g) + R(28, 84, 250, 54, 27, v) + T(50, 120, p.ask.join(' '), 26, on(v), {w: 700, fit: 206}) + R(0, 196, 360, 220, 0, grey(.04)) + [0, 1, 2, 3, 4, 5, 6].map(i => M(20 + i * 52, 220, `0:0${i}`, 12, grey(.53), {w: 700, fit: 40})).join('')
      + clip(R(-60, 240, 130, 120, 16, V), R(-60, 240, 130, 120, 0, V) + guy(-66, 211, .3)) + R(76, 240, 240, 120, 16, 'none', `stroke="${grey(.53)}" stroke-width="3" stroke-dasharray="8 8"`) + clip(R(76, 236, 150, 128, 16, L), R(76, 236, 150, 128, 0, L) + guy(88, 204, .35))
      + R(76, 236, 18, 128, 9, WH) + R(210, 236, 18, 128, 9, WH) + R(83, 284, 4, 32, 2, D) + R(217, 284, 4, 32, 2, D) + cursor(224, 316, 2.1) + R(76, 380, 284, 16, 8, V)
      + T(28, 500, p.before, 50, night.i, {w: 700, fit: 104, more: 'opacity=".55"'}) + pen('M142 484H172M160 472L173 484L160 496', night.i, 6) + T(332, 508, p.after, 64, night.a, {w: 900, a: 'end', fit: 150}) + M(28, 580, p.chat, 17, night.i, {w: 800, more: 'opacity=".6"'}); },
    moves: ['1 up 0', '2 type .15 .55', '3-10 fade 0 .3', '20 up .3', '23 up .3', '21 wipe 1.45 .25', '22 pop 1.6 .35',
      (t, N) => { const q = glide(part(t, .85, .55)), x = 90 * (1 - q); N(13).previousElementSibling.firstElementChild.setAttribute('width', 150 + x); N('13.0').setAttribute('width', 240); for (const i of [15, 17, 18]) shift(N(i), x, 0); }],
    beats: [.15, .85],
  },
  cutout: {
    draw: ({ground, paper, rot, torn, T, M, g, R, clip, guy, P, O, pen, V, V3, L, D, WH, on, hi, shadow}, p) => ground(paper.g) + rot(-3, 150, 130, torn(26, 84, 270, 88, V) + T(46, 124, p.ask[0], 34, on(V), {w: 700, fit: 230}) + T(46, 158, p.ask[1], 34, hi(V), {fit: 230})) + M(332, 72, p.chat, 15, paper.i, {w: 800, a: 'end'})
      + g('translate(0 24)', R(34, 208, 304, 214, 0, shadow, 'opacity=".15"') + R(28, 200, 176, 214, 0, WH) + clip(R(38, 210, 166, 194, 0, V), R(38, 210, 166, 194, 0, V) + guy(38, 172, .46)) + g('translate(14 10) rotate(5 280 300)', R(204, 200, 122, 214, 0, WH) + R(204, 210, 112, 194, 0, V3)) + P('M210 184V430', 'none', `stroke="${paper.i}" stroke-width="4" stroke-dasharray="9 8"`)
        + g('translate(210 452) rotate(-90)', O(-14, -11, 10, 'none', `stroke="${paper.i}" stroke-width="5"`) + O(-14, 11, 10, 'none', `stroke="${paper.i}" stroke-width="5"`) + P('M-5 -6L46 10M-5 6L46 -10', 'none', `stroke="${paper.i}" stroke-width="6" stroke-linecap="round"`)))
      + T(28, 578, p.before, 44, paper.i, {w: 700, fit: 100, more: 'opacity=".45"'}) + pen('M24 566C60 556 100 568 132 556', paper.a, 7) + rot(-3, 260, 560, torn(186, 524, 148, 70, L) + T(260, 577, p.after, 52, on(L), {w: 900, a: 'middle', fit: 124})),
    moves: ['1 drop 0', '2 up .15', '3.0-2 up .2', '3.3 L 1.15 .3 d=16 solid', '3.4 fade .35 .2', '3.5 B .5 .6 d=110', '4 up .45', '5 draw 1.35 .3', '6 drop 1.6'],
    beats: [0, 1.15],
  },
});
