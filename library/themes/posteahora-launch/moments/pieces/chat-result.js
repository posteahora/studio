// The answer in the chat is the finished video. For the reveal: "and this is what came back".
// Props: chat, ask, title (what the chat says), label (on the video). times: when the request and the video are said.
import {screen} from '../../draw.js';

export const meta = {duration: 3.2, live: true, opens: true, person: true};
export const defaults = {chat: 'Claude Code', ask: 'Edit my clip', title: 'Done, take a look', label: 'edited clip'};

export const mount = screen(defaults, {
  talk: {
    draw: ({ground, field, R, M, bub, within, tile, rot, T, O, check, WH, D, L, on}, p) => ground(field.g) + R(28, 72, 170, 46, 22, WH) + M(113, 101, p.ask, 17, D, {w: 800, a: 'middle', fit: 140}) + bub(14, 138, 332, 440, WH, {t: 'bl', r: 72})
      + within(24, 148, 312, 420, {t: null, r: 62}, tile(24, 148, 312, 420) + rot(-3, 190, 520, bub(76, 488, 228, 66, L, {t: 'br', r: 32}) + T(190, 532, p.label, 34, on(L), {a: 'middle', fit: 190}))) + O(302, 150, 34, L) + check(300, 150, 30, on(L), .2),
    moves: ['1-2 pop 0 .35 o=br', '3-4 pop .55 .6 o=20,600', '4.1 pop 1.2 .4 o=br', '5-6 pop 1.65 .35'],
    beats: [0, .55],
  },
  bolt: {
    draw: ({g, photo, bolt, man, G, M, T, shard, D, V, on, hi, grey}, p) => g('translate(0 44)', photo() + bolt(180, 300, 560, hi(D), -4) + man()) + G([[0, 0], [360, 0], [360, 112], [238, 152], [256, 116], [120, 166], [138, 128], [0, 172]], D)
      + G([[0, 172], [138, 128], [120, 166], [256, 116], [238, 152], [360, 112], [360, 124], [228, 168], [246, 132], [108, 182], [126, 144], [0, 186]], hi(D)) + bolt(40, 50, 24, hi(D)) + M(58, 56, p.chat, 15, grey(.6), {w: 800}) + T(28, 102, p.title, 34, on(D), {fit: 250}) + shard(34, 490, 206, 58, V) + T(50, 530, p.label, 33, on(V), {fit: 172}),
    moves: ['0 B .65 .6 solid', '1-2 T 0 .4', '3-4 up .2', '5 up .35', '6-7 L 1.4'],
    beats: [.2, .65],
  },
  ui: {
    draw: ({ground, field, R, M, tile, select, cursor, T, WH, D, on, hi}, p) => ground(field.g) + R(24, 64, 312, 64, 22, WH) + M(44, 103, p.title, 18, D, {w: 800, fit: 270}) + tile(40, 150, 280, 430) + select(40, 150, 280, 430, field.a) + cursor(320, 580, 1.6) + R(60, 470, 176, 50, 10, D) + T(76, 505, p.label, 28, hi(D), {fit: 146}),
    moves: ['1 up 0', '2 type .1 .5', '3 wipeD .4 .5', '4-12 fade 1.05 .15', '13 cur .8 .45', '14-15 up 1.4'],
    beats: [.1, .4],
  },
  cutout: {
    draw: ({ground, field, rot, torn, T, R, tile, tape, pen, WH, D, shadow}, p) => ground(field.g) + rot(-2, 180, 110, torn(30, 76, 300, 76, WH, {edge: false}) + T(50, 126, p.title, 38, D, {fit: 258}))
      + rot(3, 180, 360, R(50, 170, 276, 392, 0, shadow, 'opacity=".22"') + R(42, 160, 276, 392, 0, WH) + tile(54, 172, 252, 320) + T(180, 534, p.label, 34, D, {w: 700, a: 'middle', fit: 240})) + tape(180, 166, -5) + pen('M44 582C120 566 230 572 316 578', field.a, 9),
    moves: ['1 drop 0', '2-3 drop .5 .4', '2.3 up 1', '4 draw 1.4 .45'],
    beats: [0, .5],
  },
});
