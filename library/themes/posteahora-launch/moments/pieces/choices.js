// Three ideas for one moment of the video, and the one that is picked. For "it suggests, I choose".
// Props: title, options (three names; the middle one is picked), figure (what the middle one shows), note (on the frame above). times: when the options and the choice are said.
import {screen} from '../../draw.js';

export const meta = {duration: 3.2, live: true, opens: true, person: true};
export const defaults = {title: 'Pick one', options: ['Zoom', 'Figure', 'Text'], figure: '1→4', note: 'Scene 2'};

export const mount = screen(defaults, {
  talk: {
    draw: ({ground, paper, T, face, bub, rot, O, check, V3, L, V, D, on}, p) => ground(paper.g) + T(28, 112, p.title, 54, paper.i, {fit: 290}) + face(28, 136, 212, 220, {t: 'bl', r: 54})
      + bub(210, 196, 124, 60, V3, {t: 'br', r: 29}) + T(272, 236, p.options[0], 29, D, {w: 700, a: 'middle', fit: 96}) + rot(-2, 226, 444, bub(118, 404, 216, 84, L, {t: 'br', r: 40}) + T(142, 459, `${p.options[1]} ${p.figure}`.trim(), 38, on(L), {fit: 130}) + O(300, 446, 17, V) + check(298, 446, 16, on(V), .24))
      + bub(146, 510, 188, 60, V3, {t: 'br', r: 29}) + T(240, 550, p.options[2], 29, D, {w: 700, a: 'middle', fit: 152}),
    moves: ['1 up 0', '2-3 pop .1 .4 o=28,378', '4-5 pop .5 .35 o=br', '6 pop .75 .35 o=br', '7-8 pop 1 .35 o=br', '6.2-3 pop 1.55 .35'],
    beats: [.5, 1.55],
  },
  bolt: {
    draw: ({g, photo, G, edge, clip, points, guy, T, shard, V, L, D, night, on}, p) => g('translate(0 -12)', photo()) + G([...edge(432), [360, 640], [0, 640]], night.g) + G([...edge(432), ...edge(446).reverse()], night.a)
      + p.options.map((s, i) => { const x = 24 + i * 108, shape = [[x + 12, 458], [x + 104, 458], [x + 92, 558], [x, 558]], back = i === 1 ? L : night.o; return G(shape, back) + clip(`<polygon points="${points(shape)}"/>`, i === 0 ? guy(x - 8, 407, .31) : T(x + 52, i === 1 ? 524 : 520, i === 1 ? p.figure : 'Aa', i === 1 ? 44 : 52, on(back), {a: 'middle', fit: 78})) + T(x + 44, 588, s, 22, i === 1 ? night.a : night.i, {w: 700, a: 'middle', fit: 96}); }).join('')
      + g('translate(0 0)', shard(28, 44, 180, 48, V) + T(46, 78, p.title, 31, on(V), {fit: 140})),
    moves: ['1-2 B 0 .45', '12 L .2 .4', '3-5 up .4', '6-8 up .55', '9-11 up .7', '6-8 pulse 1.35 .4'],
    beats: [.4, 1.35],
  },
  ui: {
    draw: ({ground, paper, T, tile, select, R, clip, guy, cursor, V, V3, L, D, on}, p) => ground(paper.g) + T(28, 104, p.title, 44, paper.i, {fit: 304}) + tile(70, 128, 220, 250) + select(70, 128, 220, 250, paper.o)
      + p.options.map((s, i) => { const x = 20 + i * 110, back = [V3, L, D][i]; return (i === 1 ? R(x - 7, 411, 114, 146, 24, paper.o) : '') + clip(R(x, 418, 100, 100, 18, D), R(x, 418, 100, 100, 0, back) + (i === 0 ? guy(x - 6, 367, .31) : T(x + 50, i === 1 ? 484 : 486, i === 1 ? p.figure : 'Aa', i === 1 ? 40 : 50, on(back), {a: 'middle', fit: 78}))) + T(x + 50, 546, s, 22, i === 1 ? on(paper.o) : paper.i, {w: 700, a: 'middle', fit: 96}); }).join('') + cursor(222, 552, 1.9),
    moves: ['1 up 0', '2-11 up .1 .35', '12-13 up .4', '15 up .52', '16 up .52', '17-18 up .64', '19 cur .8 .5', '14 fade 1.35 .1', '15 pulse 1.35 .3'],
    beats: [.4, 1.35],
  },
  cutout: {
    draw: ({ground, field, T, rot, sheet, tile, tape, torn, clip, R, guy, pen, L, WH, V3, D, on}, p) => ground(field.g) + T(180, 108, p.title, 52, field.i, {a: 'middle', fit: 270}) + rot(-3, 180, 240, sheet(82, 130, 196, 240, tile(92, 140, 176, 190) + T(180, 360, p.note, 21, D, {w: 700, a: 'middle', fit: 170}))) + tape(180, 134, 5)
      + p.options.map((s, i) => { const x = 22 + i * 108, on1 = i === 1; return rot([-5, 3, -2][i], x + 50, 470, torn(x, 412, 100, 126, on1 ? L : WH, {edge: on1}) + (i ? T(x + 50, 476, on1 ? p.figure : 'Aa', 44, on1 ? on(L) : D, {a: 'middle', fit: 80}) : clip(R(x + 8, 420, 84, 74, 0, V3), R(x + 8, 420, 84, 74, 0, V3) + guy(x + 4, 380, .26))) + T(x + 50, 524, s, 22, on1 ? on(L) : D, {w: 700, a: 'middle', fit: 88})); }).join('')
      + pen('M124 566C96 470 116 398 184 394C254 392 262 470 238 540C222 578 158 582 116 552', field.o, 7),
    moves: ['1 up 0', '2-3 drop .1', '4 drop .5', '5 drop .65', '6 drop .8', '7 draw 1.3 .5'],
    beats: [.5, 1.3],
  },
});
