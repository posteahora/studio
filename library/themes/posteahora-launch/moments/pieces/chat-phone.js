// A phone with the chat of an AI app: the request goes out, the app answers and gets to work. For "I just ask for it", "from the chat".
// Props: chat (the app), ask (the request, two lines), reply, steps (four), hint, send. times: when the request and the answer are said.
import {screen, typing} from '../../draw.js';

export const meta = {duration: 3.2, live: true, opens: true};
export const defaults = {chat: 'Claude Code', ask: ['Edit my clip', 'for Reels'], reply: 'Sure, on it', steps: ['Read the clip', 'Wrote the plan', 'Captions ready', 'Your OK is next'], hint: 'Type here', send: 'Send'};

export const mount = screen(defaults, {
  talk: {
    draw: ({ground, field, phone, R, M, T, O, rot, bub, input, WH, D, L, V3, pale, on}, p) => ground(field.g)
      + phone(76, 96, 1.24, R(0, 0, 200, 62, 0, WH) + M(100, 50, p.chat, 13, D, {w: 800, a: 'middle', fit: 150}) + input(12, 342, 176, p.hint), {back: pale})
      + rot(3, 220, 220, bub(112, 186, 232, 104, L, {t: 'br', r: 44}) + T(136, 232, p.ask[0], 34, on(L), {fit: 186}) + T(136, 270, p.ask[1], 34, on(L), {fit: 186}))
      + rot(-3, 130, 340, bub(16, 312, 218, 76, WH, {t: 'bl', r: 36}) + T(125, 360, p.reply, 33, D, {w: 700, a: 'middle', fit: 172}))
      + bub(16, 426, 96, 54, V3, {t: 'bl', r: 26}) + [44, 64, 84].map(x => O(x, 453, 6.5, D)).join(''),
    moves: ['1 B 0 .5', '2 pop .45 .4 o=br', '3 pop 1 .4 o=bl', '4-7 pop 1.5 .3 o=bl', typing(5, 6, 7)],
    beats: [.45, 1],
  },
  bolt: {
    draw: ({ground, field, bolt, phone, R, M, T, shard, input, D, V, L, on, hi}, p) => ground(field.g) + bolt(214, 300, 700, field.a, -6)
      + phone(62, 112, 1.2, R(0, 0, 200, 64, 0, D) + bolt(22, 46, 18, hi(D)) + M(34, 51, p.chat, 13, on(D), {w: 800, fit: 150})
        + shard(44, 86, 148, 66, V) + T(54, 113, p.ask[0], 20, on(V), {fit: 120}) + T(54, 138, p.ask[1], 20, hi(V), {fit: 120})
        + p.steps.map((s, i) => bolt(24, 186 + i * 34, 22, V) + T(42, 192 + i * 34, s, 17, D, {w: 600, fit: 140})).join('') + input(12, 342, 176, p.hint), {r: -5}),
    moves: ['1 T 0 .45', '2 B 0 .5', '2.1.4-6 R .5 .35 d=70', '2.1.7-8 up .95', '2.1.9-10 up 1.2', '2.1.11-12 up 1.45', '2.1.13-14 up 1.7'],
    beats: [.5, .95],
  },
  ui: {
    draw: ({ground, field, g, R, M, T, cursor, caret, D, L, WH, V, grey, on, hi}, p) => ground(field.g)
      + g('translate(46 150) skewY(-7)', [14, 12, 10, 8, 6, 4, 2].map(i => R(i - 10, i - 10, 298, 600, 48, field.a)).join('') + R(-10, -10, 298, 600, 48, D) + R(4, 4, 270, 572, 36, WH) + R(96, 16, 86, 20, 10, D)
        + M(26, 76, p.chat, 18, grey(.53), {w: 800, fit: 220}) + T(26, 146, p.ask[0].split(' ')[0], 66, D, {fit: 226}) + T(26, 210, p.ask[0].split(' ').slice(1).join(' '), 66, D, {fit: 226}) + T(26, 264, p.ask[1], 44, hi(WH), {fit: 206})
        + caret(230, 42, D) + R(20, 318, 236, 76, 38, V) + T(48, 368, p.send, 38, on(V), {fit: 180})) + cursor(258, 472, 2.4),
    moves: ['1 B 0 .5', '1.11 type .4 .25', '1.12 type .65 .3', '1.13 type .95 .4', '1.14 fade 1.35 .1', '2 cur 1.3 .45', '1.15-16 pulse 1.75 .3 k=-.07'],
    beats: [.4, 1.3],
  },
  cutout: {
    draw: ({ground, field, g, R, M, T, phone, input, rot, torn, pen, WH, D, L, shadow, on}, p) => ground(field.g)
      + g('translate(82 140) rotate(-4) scale(1.05)', R(-20, -20, 240, 450, 46, shadow), .22) + g('translate(78 132) rotate(-4) scale(1.05)', R(-20, -20, 240, 450, 46, WH))
      + phone(78, 132, 1.05, M(100, 54, p.chat, 14, D, {w: 800, a: 'middle', fit: 160}) + input(12, 346, 176, p.hint), {r: -4})
      + rot(4, 220, 270, torn(116, 216, 220, 92, L) + T(136, 258, p.ask[0], 32, on(L), {fit: 180}) + T(136, 294, p.ask[1], 32, on(L), {fit: 180}))
      + rot(-5, 120, 390, torn(22, 356, 200, 66, D) + T(122, 400, p.reply, 31, on(D), {w: 700, a: 'middle', fit: 166})) + pen('M250 330C300 342 306 392 262 414M284 398L258 416L284 430', field.a, 8),
    moves: ['1-3 B 0 .5', '4 drop .5', '5 drop 1.05', '6 draw 1.45 .4'],
    beats: [.5, 1.05],
  },
});
