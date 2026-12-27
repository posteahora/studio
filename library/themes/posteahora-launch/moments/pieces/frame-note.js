// A note left on a frame, and the frame after it: the words are larger. For "I circle it and write", rounds of notes, control.
// Props: note, word (what changes on the frame), before, after, at, title. times: when the note and the change are said.
import {screen} from '../../draw.js';

export const meta = {duration: 3.2, live: true, opens: true, person: true};
export const defaults = {note: 'Make it bigger', word: 'everywhere', before: 'Before', after: 'After', at: 'Note at 0:03', title: 'Point and write'};
const cut = s => { const [first, ...rest] = s.split(' '); return [first, rest.join(' ')]; };

export const mount = screen(defaults, {
  talk: {
    draw: ({ground, field, face, R, M, rot, bub, T, within, tile, D, WH, L, on}, p) => ground(field.g) + face(24, 64, 164, 176, {t: 'bl', r: 44}) + R(60, 206, 92, 24, 12, D) + M(106, 223, p.word, 14, on(D), {w: 800, a: 'middle', fit: 80})
      + rot(3, 250, 170, bub(166, 124, 172, 78, WH, {t: 'bl', r: 36}) + T(252, 174, p.note, 31, D, {w: 700, a: 'middle', fit: 140})) + bub(50, 280, 290, 300, WH, {t: 'br', r: 64}) + within(60, 290, 270, 280, {t: null, r: 55}, tile(60, 290, 270, 280))
      + rot(-3, 190, 530, bub(24, 488, 296, 84, L, {t: null, r: 40}) + T(172, 547, p.word, 62, on(L), {a: 'middle', fit: 250})),
    moves: ['1-4 pop 0 .4 o=24,262', '5 pop .5 .4 o=bl', '6-7 pop 1.1 .45 o=330,604', '8 pop 1.6 .4'],
    beats: [.5, 1.1],
  },
  bolt: {
    draw: ({ground, paper, g, guy, T, shard, M, G, edge, bolt, V, L, D, on, hi}, p) => { const v = paper.o; return ground(paper.g) + guy(150, -32, .54) + T(28, 96, p.before, 30, paper.i, {w: 700, fit: 130}) + shard(190, 226, 104, 30, D) + M(203, 247, p.word, 17, on(D), {w: 800, fit: 78})
      + G([...edge(330), [360, 640], [0, 640]], v) + guy(74, 258, .6) + G([...edge(330), ...edge(348).reverse()], hi(v)) + shard(20, 150, 150, 50, V) + bolt(40, 175, 24, hi(V)) + T(54, 183, p.note, 24, on(V), {w: 700, fit: 102}) + T(28, 400, p.after, 28, on(v), {w: 700, fit: 86}) + shard(24, 508, 304, 88, L) + T(42, 570, p.word, 70, on(L), {fit: 262}); },
    moves: ['1 up 0 .3', '2 up .05', '3-4 up .15', '8-10 L .55 .35', '5 B 0 .4', '7 B 0 .4', '6 B 1.05 .5', '11 up 1.45', '12-13 pop 1.6 .4'],
    beats: [.55, 1.05],
  },
  ui: {
    draw: ({ground, night, T, tile, R, M, G, caret, send, cursor, D, L, V, V3, WH, grey, on, hi}, p) => ground(night.g) + [[20, p.before], [186, p.after]].map(([x, s], i) => T(x, 92, s, 25, i ? night.a : night.i, {w: 700, fit: 150}) + tile(x, 108, 154, 214)).join('') + R(56, 284, 82, 22, 4, D) + M(97, 300, p.word, 14, on(D), {w: 800, a: 'middle', fit: 72})
      + R(50, 279, 94, 32, 0, 'none', `stroke="${V3}" stroke-width="3" stroke-dasharray="6 5"`) + R(186, 270, 154, 46, 0, L) + T(263, 305, p.word, 36, on(L), {a: 'middle', fit: 134}) + G([[84, 350], [98, 330], [112, 350]], WH) + R(20, 348, 320, 150, 28, WH) + M(44, 384, p.at, 15, grey(.45), {fit: 200}) + T(44, 436, p.note, 46, D, {fit: 226}) + caret(400, 42, V)
      + send(302, 464, 26, V, hi(V)) + cursor(308, 472, 1.9) + T(28, 572, p.title, 38, night.i, {fit: 304}),
    moves: ['1-2 up 0', '5-6 up .1', '7 fade .45 .15', '10-11 pop .55 .35 o=98,330', '12 up .75', '13 type .85 .4', '14 fade 1.25 .1', '15-16 pop .75 .3', '17 cur 1 .4', '3-4 up 1.7', '8-9 pop 1.95 .35', '18 up .3'],
    beats: [.55, 1.7],
  },
  cutout: {
    draw: ({ground, paper, rot, sheet, tile, R, M, pen, T, torn, V, L, D, shadow, on}, p) => { const [a, b] = cut(p.note), two = b ? [[132, a], [170, b]] : [[152, a]]; return ground(paper.g) + rot(-4, 110, 170, sheet(22, 64, 168, 210, tile(32, 74, 148, 164) + R(66, 208, 80, 22, 0, D) + M(106, 224, p.word, 14, on(D), {w: 800, a: 'middle', fit: 70}) + M(34, 262, p.before, 16, D, {w: 800, fit: 140}))) + pen('M54 216C52 196 158 190 160 214C160 240 62 246 52 222', paper.o, 6)
      + rot(5, 266, 140, R(204, 84, 136, 122, 0, shadow, 'opacity=".18"') + R(200, 78, 136, 122, 0, L) + two.map(([y, s]) => T(268, y, s, 36, on(L), {a: 'middle', fit: 112})).join('')) + pen('M286 218C306 246 300 270 280 290M276 264L278 293L306 284', paper.a, 8)
      + rot(3, 190, 440, sheet(72, 290, 258, 310, tile(84, 302, 234, 240) + M(316, 588, p.after, 17, D, {w: 800, a: 'end', fit: 90}))) + rot(-3, 170, 510, torn(28, 488, 280, 74, V) + T(168, 544, p.word, 60, on(V), {a: 'middle', fit: 238})); },
    moves: ['1 drop 0', '2 draw .4 .35', '3 drop .75', '4 draw 1.1 .3', '5 drop 1.35', '6 drop 1.75'],
    beats: [.75, 1.35],
  },
});
