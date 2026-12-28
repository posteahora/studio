// A request to the chat laid over the person themselves, who stays in the picture. For one command said out loud: "add captions".
// Props: chat, ask, question (what the chat asks first), said (a caption under it), where. times: when the question and the request are said.
import {screen} from '../../draw.js';

export const meta = {duration: 3.2, live: true, opens: true, person: true};
export const defaults = {chat: 'Codex', ask: 'Add captions', question: 'What shall I do?', said: 'I post everywhere', where: 'in Codex'};

export const mount = screen(defaults, {
  talk: {
    draw: ({photo, rot, bub, T, P, R, M, WH, D, L, V, on}, p) => photo() + rot(-3, 120, 80, bub(20, 60, 196, 60, WH, {t: 'bl', r: 28}) + T(118, 100, p.question, 30, D, {w: 700, a: 'middle', fit: 160})) + rot(2, 230, 470, bub(76, 424, 262, 90, L, {t: null, r: 42}) + T(207, 482, p.ask, 38, on(L), {a: 'middle', fit: 214}))
      + P('M176 440Q186 414 180 396Q214 410 232 436Z', L) + R(28, 540, 150, 40, 20, V) + M(103, 566, p.where, 17, on(V), {w: 800, a: 'middle', fit: 124}),
    moves: ['1 pop .1 .4 o=bl', '2-3 pop .85 .4 o=180,396', '4-5 up 1.35'],
    beats: [.1, .85],
  },
  bolt: {
    draw: ({g, photo, G, bolt, M, T, field}, p) => g('translate(0 118)', photo()) + G([[0, 0], [360, 0], [360, 170], [238, 214], [256, 176], [120, 230], [138, 190], [0, 236]], field.g)
      + G([[0, 236], [138, 190], [120, 230], [256, 176], [238, 214], [360, 170], [360, 184], [228, 232], [246, 194], [108, 248], [126, 208], [0, 252]], field.a) + bolt(40, 76, 26, field.a) + M(60, 82, p.chat, 16, field.i, {w: 800}) + T(28, 136, p.ask, 44, field.i, {fit: 304}),
    moves: ['0 T 0 .5 d=118 solid', '1-2 T 0 .5', '3-4 up .35', '5 type .55 .7'],
    beats: [.35, .55],
  },
  ui: {
    draw: ({ground, night, R, M, T, send, tile, select, WH, D, V, grey, on, hi}, p) => ground(night.g) + R(16, 64, 328, 150, 26, WH) + M(38, 98, p.chat, 16, grey(.45), {w: 800}) + T(38, 146, p.ask, 38, D, {fit: 284}) + R(38, 170, 190, 12, 6, grey(.88)) + R(38, 170, 130, 12, 6, V) + send(306, 180, 20, V, hi(V))
      + tile(28, 240, 304, 350) + select(28, 240, 304, 350, night.o === D ? night.i : night.o) + R(60, 524, 240, 48, 8, D) + T(180, 557, p.said, 29, on(D), {w: 700, a: 'middle', fit: 208}),
    moves: ['1-2 T 0 .4', '4 fade 0 .3', '3 type .4 .6', '5 wipe 1 .6', '6-7 pop .3 .35', '8 B .1 .5 d=120', '9-17 fade 1.5 .15', '18-19 up 1.65'],
    beats: [.3, .4],
  },
  cutout: {
    draw: ({ground, field, paperMan, rot, torn, M, T, L, D, on}, p) => ground(field.g) + paperMan(20, 68, .9) + rot(-3, 170, 120, torn(24, 72, 312, 108, L) + M(46, 104, p.chat, 16, on(L), {w: 800, fit: 260}) + T(46, 152, p.ask, 40, on(L), {fit: 268})) + rot(-2, 180, 560, torn(52, 528, 256, 58, D) + T(180, 569, p.said, 32, on(D), {w: 700, a: 'middle', fit: 220})),
    moves: ['1 B 0 .5', '2 drop .5', '3 drop 1.25'],
    beats: [0, .5],
  },
});
