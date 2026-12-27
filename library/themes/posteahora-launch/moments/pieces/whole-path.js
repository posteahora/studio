// The whole way in five steps, from the clip to the post. For the overview: "here is how it works", the end of a tutorial.
// Props: title, steps (five), said (the same five as things people say, for the look "talk"). times: when each of the five is said.
import {screen} from '../../draw.js';

export const meta = {duration: 3.2, live: true, opens: true};
export const defaults = {title: 'From clip to post', steps: ['Clip', 'Plan', 'Your yes', 'Video', 'Published'], said: ['My clip', 'Here is the plan', 'Yes, go', 'Your video!', 'Published']};

export const mount = screen(defaults, {
  talk: {
    draw: ({ground, paper, bub, T, net, V, L, D, on}, p) => ground(paper.g) + [[196, 62, 140, 60, paper.o, 'br', 32], [24, 142, 220, 66, D, 'bl', 31], [156, 234, 180, 74, L, 'br', 40], [24, 336, 228, 88, V, 'bl', 46]].map(([x, y, w, h, f, t, z], i) => bub(x, y, w, h, f, {t, r: h * .46}) + T(x + w / 2, y + h / 2 + z * .34, p.said[i], z, on(f), {a: 'middle', fit: w - 38})).join('')
      + bub(66, 460, 270, 120, L, {t: 'br', r: 52}) + T(201, 506, p.said[4], 34, on(L), {a: 'middle', fit: 200}) + [0, 1, 2, 3].map(i => net(i, 117 + i * 56, 546, .8, on(L), L)).join(''),
    moves: ['1-2 pop 0 .35 o=br', '3-4 pop .4 .35 o=bl', '5-6 pop .8 .35 o=br', '7-8 pop 1.2 .35 o=bl', '9-10 pop 1.6 .35 o=br', '11-14 up 1.85'],
    beats: [0, .4, .8, 1.2, 1.6],
  },
  bolt: {
    draw: ({ground, field, G, T, shard, WH, L, V, V2, on}, p) => ground(field.g) + G([[0, 0], [360, 0], [360, 86], [0, 140]], field.o) + T(28, 84, p.title, 46, on(field.o), {fit: 300}) + `<polyline points="58,186 276,262 96,346 284,430 104,520" fill="none" stroke="${field.a}" stroke-width="16" stroke-linejoin="miter"/>`
      + [[30, 162, 104, WH], [212, 240, 112, field.o], [30, 322, 140, L], [206, 408, 126, field.o], [30, 494, 206, WH]].map(([x, y, w, f], i) => shard(x, y, w, 56, f) + T(x + 18, y + 39, p.steps[i], 33, i === 4 ? V : on(f), {fit: w - 40})).join(''),
    moves: ['1 T 0 .35', '2 up .1', '3 draw .4 1.4', '4-5 L .25 .35', '6-7 R .65 .35', '8-9 L 1 .35', '10-11 R 1.35 .35', '12-13 L 1.7 .35'],
    beats: [.25, .65, 1, 1.35, 1.7],
  },
  ui: {
    draw: ({ground, field, R, T, O, check, cursor, V, V2, V4, WH, D, L, on, hi}, p) => ground(field.g) + p.steps.map((s, i) => { const y = 70 + i * 104, now = i === 2, x = now ? 14 : 36, w = now ? 332 : 288, h = now ? 92 : 78, f = now ? L : i < 2 ? WH : V4; return R(x, y + 8, w, h, 26, now ? D : V2) + R(x, y, w, h, 26, f) + T(x + 28, y + h / 2 + (now ? 18 : 14), s, now ? 52 : 39, i > 2 ? on(V) : on(f), {fit: w - 116})
      + (i < 2 ? O(x + w - 40, y + 39, 18, V) + check(x + w - 42, y + 39, 17, on(V), .24) : now ? O(x + w - 46, y + 46, 25, D) + check(x + w - 48, y + 46, 22, hi(D), .22) : O(x + w - 40, y + 39, 16, 'none', `stroke="${on(V)}" stroke-width="4"`)); }).join('') + cursor(292, 336, 2.4),
    moves: ['1-3 up 0', '6-8 up .1', '11-13 up .2', '16-19 up .3', '20-23 up .4', '4-5 pop .6 .3', '9-10 pop .9 .3', '24 cur 1 .5', '14-15 pop 1.5 .35'],
    beats: [0, .1, .2, .3, .4],
  },
  cutout: {
    draw: ({ground, paper, P, rot, torn, T, pen, V, V3, L, D, on}, p) => ground(paper.g) + P('M90 116C250 96 330 170 250 214C170 256 60 226 72 310C84 380 300 326 292 412C284 480 150 450 116 540', 'none', `stroke="${paper.o}" stroke-width="8" stroke-linecap="round" stroke-dasharray="2 18"`)
      + rot(-4, 90, 110, torn(28, 80, 118, 64, V) + T(87, 124, p.steps[0], 36, on(V), {a: 'middle', fit: 98})) + rot(3, 266, 210, torn(200, 180, 132, 64, D) + T(266, 224, p.steps[1], 36, on(D), {a: 'middle', fit: 110})) + rot(-3, 90, 316, torn(24, 282, 150, 70, L) + T(99, 330, p.steps[2], 40, on(L), {a: 'middle', fit: 126})) + rot(4, 272, 410, torn(196, 376, 138, 68, V3) + T(265, 422, p.steps[3], 36, D, {a: 'middle', fit: 112}))
      + pen('M94 490L126 522M126 490L94 522', paper.a, 9) + rot(-3, 190, 570, torn(72, 530, 256, 68, V) + T(200, 577, p.steps[4], 44, on(V), {a: 'middle', fit: 210})),
    moves: ['1 wipeD .15 1.4', '2 drop 0', '3 drop .4', '4 drop .75', '5 drop 1.1', '6 pop 1.45 .25', '7 drop 1.65'],
    beats: [0, .4, .75, 1.1, 1.65],
  },
});
