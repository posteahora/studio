// The raw clip is dropped into the studio. For the first step: "you only film it", "upload the clip".
// Props: title (two lines), file, length, me, reply, foot. times: when the clip and the answer are said.
import {screen} from '../../draw.js';

export const meta = {duration: 3.2, live: true, opens: true, person: true};
export const defaults = {title: ['Drop your clip', 'in the chat'], file: 'clip.mov', length: '0:42', me: 'You', reply: 'Got it!', foot: 'To the studio'};

export const mount = screen(defaults, {
  talk: {
    draw: ({ground, field, M, bub, within, tile, play, T, rot, L, WH, V, D, on}, p) => ground(field.g) + M(332, 82, p.me, 17, field.i, {w: 800, a: 'end'}) + bub(66, 98, 270, 344, L, {t: 'br', r: 56}) + within(78, 110, 246, 262, {t: null, r: 46}, tile(78, 110, 246, 262)) + play(290, 338, 24, WH, V)
      + T(96, 416, p.file, 31, on(L), {fit: 140}) + M(306, 414, p.length, 18, on(L), {w: 800, a: 'end', fit: 60}) + rot(-3, 130, 520, bub(24, 484, 212, 76, WH, {t: 'bl', r: 36}) + T(130, 533, p.reply, 34, D, {a: 'middle', fit: 166})),
    moves: ['1 up 0', '2-7 pop .1 .45 o=br', '8 pop 1.1 .4 o=bl'],
    beats: [.1, 1.1],
  },
  bolt: {
    draw: ({ground, night, bolt, rot, R, tile, T, M, G, edge, WH, D, V, on, hi}, p) => { const v = night.o; return ground(night.g) + bolt(196, 250, 640, night.a, -6) + rot(-7, 180, 240, R(84, 84, 196, 286, 0, WH) + tile(94, 94, 176, 220) + T(98, 352, p.file, 30, D, {fit: 116}) + M(268, 350, p.length, 18, V, {w: 800, a: 'end', fit: 46}))
      + G([...edge(462), [360, 640], [0, 640]], v) + T(28, 528, p.title[0], 56, on(v), {fit: 304}) + T(28, 580, p.title[1], 46, hi(v), {w: 700, fit: 260}); },
    moves: ['1 T 0 .4', '3 B 0 .4', '2 T .3 .5', '4 up .85', '5 up 1.05'],
    beats: [.3, .85],
  },
  ui: {
    draw: ({ground, field, R, rot, tile, T, cursor, WH, V2, D}, p) => ground(field.g) + R(26, 64, 308, 430, 34, 'none', `stroke="${field.a}" stroke-width="6" stroke-dasharray="20 14"`) + rot(7, 190, 260, R(82, 112, 204, 296, 22, V2) + R(74, 102, 204, 296, 22, WH) + tile(84, 112, 184, 228) + T(90, 378, p.file, 29, D, {fit: 170})) + cursor(240, 356, 3) + T(28, 564, p.title[0], 50, field.i, {fit: 304}),
    moves: ['1 fade 0 .25', '2-3 R .15 .8 d=280 y=200 solid', '4 up 1.1', '1 pulse .95 .35'],
    beats: [.15, .95],
  },
  cutout: {
    draw: ({ground, paper, rot, sheet, tile, T, M, tape, torn, pen, V, V2, D, WH, on}, p) => ground(paper.g) + rot(-5, 180, 240, sheet(72, 78, 216, 320, tile(84, 90, 192, 250) + T(88, 378, p.file, 28, D, {w: 700, fit: 120}) + M(272, 376, p.length, 16, V, {w: 800, a: 'end', fit: 56}))) + tape(190, 84, -9)
      + torn(18, 404, 324, 196, paper.o) + pen('M36 424L180 508L324 424', paper.o === V ? V2 : V, 6) + T(180, 568, p.foot, 38, on(paper.o), {a: 'middle', fit: 264}) + pen('M302 176C340 220 340 288 312 338M298 318L309 342L332 328', paper.a, 8),
    moves: ['3-7 B 0 .45', '1-2 T .4 .55 solid', '8 draw 1.1 .5'],
    beats: [.4, 1.1],
  },
});
