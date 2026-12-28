// One request, either of two chats: Claude Code or Codex, the video comes out the same. For "use the one you have".
// Props: chats (two), ask (the request, two lines), title, note (two words: "same video"), foot. times: when the first chat, the second and the request are said.
import {screen} from '../../draw.js';

export const meta = {duration: 3.2, live: true, opens: true};
export const defaults = {chats: ['Claude Code', 'Codex'], ask: ['Edit my clip', 'for Reels'], title: 'Pick your chat', note: 'same video', foot: 'the very same request'};
const cut = s => { const [first, ...rest] = s.split(' '); return [first, rest.join(' ')]; };

export const mount = screen(defaults, {
  talk: {
    draw: ({ground, field, rot, bub, T, WH, L, D, on}, p) => { const [a, b] = cut(p.chats[0]), one = b ? [[146, a], [188, b]] : [[168, a]], dark = field.o; return ground(field.g)
      + rot(-3, 130, 150, bub(22, 92, 216, 124, WH, {t: 'bl', r: 50}) + one.map(([y, s]) => T(130, y, s, 42, D, {a: 'middle', fit: 176})).join(''))
      + rot(3, 250, 290, bub(134, 238, 204, 106, dark, {t: 'br', r: 46}) + T(236, 308, p.chats[1], 50, on(dark), {a: 'middle', fit: 164}))
      + bub(24, 392, 312, 122, L, {t: null, r: 52}) + T(180, 446, p.ask[0], 40, on(L), {a: 'middle', fit: 256}) + T(180, 488, p.ask[1], 40, on(L), {a: 'middle', fit: 256}) + T(180, 572, p.foot, 28, field.i, {w: 700, a: 'middle', fit: 304}); },
    moves: ['1 pop .1 .4 o=bl', '2 pop .4 .4 o=br', '3-5 pop .95 .4', '6 up 1.45'],
    beats: [.1, .4, .95],
  },
  bolt: {
    draw: ({ground, night, G, T, shard, WH, D, L, on}, p) => { const [a, b] = cut(p.chats[0]), [c, d] = cut(p.note), v = night.o; return ground(night.g)
      + G([[0, 0], [250, 0], [150, 250], [224, 238], [96, 640], [0, 640]], v) + G([[250, 0], [282, 0], [196, 232], [262, 222], [128, 640], [96, 640], [224, 238], [150, 250]], L)
      + T(24, 138, a, 44, on(v), {fit: 164}) + T(24, 180, b, 44, on(v), {fit: 150}) + T(338, 506, p.chats[1], 50, night.i, {a: 'end', fit: 180})
      + shard(30, 304, 300, 84, WH) + T(48, 360, p.ask[0], 44, D, {fit: 252}) + T(24, 588, c, 34, on(v), {w: 700, fit: 80}) + T(338, 588, d, 34, night.a, {w: 700, a: 'end', fit: 170}); },
    moves: ['1 L 0 .4', '2 T .05 .4', '3-4 up .4', '5 up .55', '6-7 pop .85', '8 up 1.35', '9 up 1.5'],
    beats: [.4, .55, .85],
  },
  ui: {
    draw: ({ground, paper, T, R, cursor, caret, send, V, L, D, WH, on, hi}, p) => { const [a, b] = cut(p.chats[0]), one = b ? [[194, a], [224, b]] : [[209, a]]; return ground(paper.g) + T(28, 118, p.title, 50, paper.i, {fit: 304})
      + R(18, 152, 324, 96, 48, D) + R(26, 160, 176, 80, 40, L) + T(114, one[0][0], one[0][1], 27, on(L), {a: 'middle', fit: 140}) + T(114, 224, b, 27, on(L), {a: 'middle', fit: 140}) + T(268, 211, p.chats[1], 32, on(D), {w: 700, a: 'middle', fit: 118}) + cursor(180, 216, 1.9)
      + R(18, 292, 324, 190, 30, WH, `stroke="${D}" stroke-width="4"`) + T(42, 352, p.ask[0], 42, D, {fit: 270}) + T(42, 400, p.ask[1], 42, D, {fit: 270}) + caret(366, 42, V) + send(296, 436, 30, V, hi(V)) + T(28, 548, p.foot, 31, paper.a, {fit: 304}); },
    moves: ['1 up 0', '2-6 up .1', '8 up .3 .35', '7 cur .35 .5', '9 type .8 .35', '10 type 1.15 .35', '11 fade 1.5 .1', '12-13 pop 1.5 .35', '14 up 1.85'],
    beats: [.1, .35, .8],
  },
  cutout: {
    draw: ({ground, field, rot, torn, T, pen, R, tile, tape, WH, D, on, shadow}, p) => { const [a, b] = cut(p.chats[0]), one = b ? [[136, a], [172, b]] : [[154, a]]; return ground(field.g)
      + rot(-5, 110, 140, torn(24, 88, 168, 104, WH, {edge: false}) + one.map(([y, s]) => T(108, y, s, 36, D, {a: 'middle', fit: 140})).join('')) + rot(4, 266, 180, torn(208, 132, 130, 84, field.o) + T(273, 186, p.chats[1], 36, on(field.o), {a: 'middle', fit: 108}))
      + pen('M104 214C108 252 124 272 146 288M118 288L148 291L146 262', field.a, 8) + pen('M278 238C274 262 260 278 240 290M242 264L238 292L268 292', field.a, 8)
      + rot(-3, 184, 430, R(94, 316, 186, 226, 0, shadow, 'opacity=".2"') + R(88, 308, 186, 226, 0, WH) + tile(98, 318, 166, 166) + T(181, 518, p.note, 24, D, {w: 700, a: 'middle', fit: 160})) + tape(180, 306, -6); },
    moves: ['1 drop .1', '2 drop .35', '3 draw .75 .35', '4 draw .9 .35', '5-6 drop 1.2'],
    beats: [.1, .35, 1.2],
  },
});
