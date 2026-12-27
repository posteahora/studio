// The chat works through the job by itself: the steps of the edit are ticked one after another. For "it does the rest", "while I have coffee".
// Props: chat (the app), ask, me, steps (four), status, done, where. times: when each of the four steps is said.
import {screen} from '../../draw.js';

export const meta = {duration: 3.2, live: true, opens: true};
export const defaults = {chat: 'Codex', ask: 'Edit my clip', steps: ['Read the clip', 'Write the plan', 'Cut the pauses', 'Add captions'], status: 'works by itself', done: 'Done!', where: 'on your computer'};

export const mount = screen(defaults, {
  talk: {
    draw: ({ground, paper, T, bub, dots, R, O, check, rot, V, L, D, W, V3, WH, grey, on}, p) => ground(paper.g) + T(28, 122, p.chat, 58, paper.i) + bub(20, 152, 320, 330, D, {t: 'bl', r: 46}) + dots(52, 186, [V, L, V3])
      + R(120, 210, 200, 54, 25, L) + T(220, 245, p.ask, 25, on(L), {w: 700, a: 'middle', fit: 164})
      + p.steps.slice(0, 3).map((s, i) => R(40, 282 + i * 60, 230, 48, 22, grey(.1)) + O(66, 306 + i * 60, 11, V) + check(65, 306 + i * 60, 10, on(V), .28) + T(88, 313 + i * 60, s, 20, on(D), {w: 600, fit: 168})).join('')
      + rot(-3, 230, 556, bub(150, 514, 186, 68, V, {t: 'br', r: 32}) + T(243, 559, p.done, 38, on(V), {a: 'middle', fit: 150})),
    moves: ['1 up 0', '2-5 pop .1 .4 o=bl', '6-7 pop .45 .35 o=br', '8-11 up .8', '12-15 up 1.1', '16-19 up 1.4', '20 pop 1.75 .4 o=br'],
    beats: [.8, 1.1, 1.4, 1.75],
  },
  bolt: {
    draw: ({ground, night, T, G, dots, V, L, V3, on, hi}, p) => { const b = night.o; return ground(night.g) + T(28, 140, p.chat, 88, night.i, {fit: 300}) + G([[0, 196], [360, 164], [360, 470], [236, 512], [256, 470], [116, 524], [136, 478], [0, 520]], b) + dots(30, 218, [hi(b), on(b), V3])
      + p.steps.map((s, i) => { const y = 268 + i * 52, q = i < 3 ? 1 : .6; return T(28, y, s, 25, on(b), {w: 700, fit: 290}) + G([[28, y + 10], [28 + 290 * q, y + 10], [20 + 290 * q, y + 18], [24, y + 18]], q === 1 ? on(b) : hi(b)); }).join('')
      + T(28, 590, p.status, 42, night.a, {fit: 304}); },
    moves: ['1 L 0 .4', '2-5 B 0 .45', '6 up .4', '7 wipe .45 .3', '8 up .7', '9 wipe .75 .3', '10 up 1', '11 wipe 1.05 .3', '12 up 1.3', '13 wipe 1.35 .5', '14 up 1.75'],
    beats: [.4, .7, 1, 1.3],
  },
  ui: {
    draw: ({ground, field, g, T, solid, R, dots, M, V, V2, V3, L, D, WH, grey, on, hi}, p) => ground(field.g) + T(28, 124, p.chat, 62, field.i, {fit: 304})
      + g('matrix(1 -.14 0 1 26 206)', solid([[0, 0], [420, 0], [420, 330], [0, 330]], -10, 12, D, V2) + R(0, 0, 420, 42, 0, grey(.07)) + dots(24, 21, [L, WH, V3]) + R(0, 42, 58, 288, 0, grey(.04)) + [0, 1, 2].map(i => R(17, 62 + i * 40, 24, 24, 7, i ? grey(.14) : V)).join('')
        + p.steps.map((s, i) => { const y = 90 + i * 62, q = i < 3 ? 1 : .55; return T(78, y, s, 25, q === 1 ? on(D) : hi(D), {w: 700, fit: 220}) + R(78, y + 12, 230, 9, 4.5, grey(.14)) + R(78, y + 12, 230 * q, 9, 4.5, q === 1 ? V : hi(D)); }).join(''))
      + R(28, 556, 176, 38, 19, L) + M(116, 581, p.where, 16, on(L), {w: 800, a: 'middle', fit: 148}),
    moves: ['1 up 0', '2 R .05 .55', '2.19 up .5', '2.21 wipe .55 .3', '2.22 up .8', '2.24 wipe .85 .3', '2.25 up 1.1', '2.27 wipe 1.15 .3', '2.28 up 1.4', '2.30 wipe 1.45 .4', '3-4 up 1.85'],
    beats: [.5, .8, 1.1, 1.4],
  },
  cutout: {
    draw: ({ground, paper, T, rot, sheet, R, dots, P, pen, tape, torn, V, L, V3, D, WH, grey, on, hi}, p) => ground(paper.g) + T(28, 118, p.chat, 58, paper.i)
      + rot(-2, 180, 340, sheet(28, 150, 304, 350, R(28, 150, 304, 40, 2, V) + dots(50, 170, [L, WH, V3])
        + p.steps.map((s, i) => T(92, 244 + i * 66, s, 27, D, {w: 700, fit: 226}) + P(`M52 ${262 + i * 66}H310`, 'none', `stroke="${grey(.86)}" stroke-width="2"`) + R(52, 222 + i * 66, 26, 26, 3, 'none', `stroke="${D}" stroke-width="3"`)).join('')
        + [0, 1, 2].map(i => pen(`M54 ${234 + i * 66}l9 11l24 -30`, V, 7)).join('') + pen('M88 464C150 454 230 458 300 460', L, 8))) + tape(180, 152, -4)
      + rot(3, 250, 556, torn(168, 526, 168, 54, L) + T(252, 564, p.done, 30, on(L), {a: 'middle', fit: 138})),
    moves: ['1 up 0', '2-3 drop .1', '2.18 draw .6 .25', '2.19 draw .9 .25', '2.20 draw 1.2 .25', '2.21 draw 1.5 .3', '4 drop 1.75'],
    beats: [.6, .9, 1.2, 1.5],
  },
});
