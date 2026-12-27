// The style of the video is chosen: theme, colours, captions. For "make it yours", brand colours, one look for every video.
// Props: labels (three), theme (the chosen one), other (another theme), word (a caption). times: when each of the three is said.
import {screen} from '../../draw.js';

export const meta = {duration: 3.2, live: true, opens: true, person: true};
export const defaults = {labels: ['Theme', 'Colours', 'Captions'], theme: 'Studio', other: 'Talk', word: 'everywhere'};

export const mount = screen(defaults, {
  talk: {
    draw: ({ground, night, face, rot, bub, T, M, O, R, WH, V, L, D, on, hi}, p) => { const back = night.o === D ? D : V; return ground(night.g) + face(76, 64, 208, 214, {t: 'bl', r: 56}) + rot(-3, 200, 262, bub(120, 236, 156, 50, L, {t: null, r: 24}) + T(198, 270, p.word, 30, on(L), {a: 'middle', fit: 130}))
      + p.labels.map((s, i) => { const f = [WH, back, L][i], y = 338 + i * 88; return bub(24 + i * 12, y, 300, 68, f, {t: i % 2 ? 'br' : 'bl', r: 33}) + T(48 + i * 12, y + 44, s, 29, on(f), {w: 700, fit: 128}); }).join('') + M(300, 379, p.theme, 20, V, {w: 800, a: 'end', fit: 110})
      + [L, WH, V].map((c, i) => O(232 + i * 36, 460, 13, c, `stroke="${on(back)}" stroke-width="2"`)).join('') + O(232, 460, 18, 'none', `stroke="${hi(back)}" stroke-width="3"`) + R(220, 532, 110, 32, 16, D) + M(275, 554, p.word, 17, hi(D), {w: 800, a: 'middle', fit: 94}); },
    moves: ['1-2 pop 0 .4 o=80,300', '4-5 pop .4 .35 o=bl', '6-7 pop .65 .35 o=br', '8-9 pop .9 .35 o=bl', '10 up .75', '11-13 pop 1 .3', '14 pop 1.35 .25', '15-16 pop 1.15 .3', '3 pop 1.65 .4'],
    beats: [.4, .65, .9],
  },
  bolt: {
    draw: ({ground, field, G, bolt, guy, T, shard, pen, V, V3, L, D, W, on}, p) => ground(field.g) + G([[0, 0], [130, 0], [84, 250], [128, 238], [60, 640], [0, 640]], field.o) + G([[262, 0], [360, 0], [360, 640], [196, 640], [262, 300], [222, 312]], V3) + bolt(186, 220, 430, field.a, -4) + guy(44, 38, .78) + G([[0, 440], [360, 404], [360, 640], [0, 640]], D)
      + p.labels.map((s, i) => T(28, 478 + i * 52, s, 25, on(D), {w: 700, fit: 136})).join('') + shard(180, 452, 152, 38, V) + T(196, 480, p.theme, 25, on(V), {w: 700, fit: 112}) + [V, L, V3, W].map((c, i) => G([[186 + i * 37, 508], [216 + i * 37, 508], [208 + i * 37, 540], [178 + i * 37, 540]], c)).join('') + pen('M184 550H206', L, 5) + shard(180, 556, 152, 40, L) + T(196, 585, p.word, 26, on(L), {fit: 116}),
    moves: ['1 T 0 .4', '2 T .08 .4', '3 T .2 .4', '4 B 0 .45', '5 B .1 .4', '6-8 up .4', '9-10 R .6 .35', '11 up .85', '12 up .93', '13 up 1.01', '14 up 1.09', '15 wipe 1.35 .2', '16-17 R 1.45 .35'],
    beats: [.6, .85, 1.45],
  },
  ui: {
    draw: ({g, photo, R, T, M, O, cursor, L, D, V, V3, W, grey, on}, p) => g('translate(0 -56)', photo()) + R(70, 346, 220, 52, 10, L) + T(180, 384, p.word, 38, on(L), {a: 'middle', fit: 190}) + R(0, 418, 360, 240, 34, D) + p.labels.map((s, i) => T(26, 466 + i * 56, s, 24, on(D), {w: 700, fit: 118})).join('')
      + R(156, 438, 180, 42, 21, grey(.09)) + R(160, 442, 90, 34, 17, V) + M(205, 465, p.theme, 16, on(V), {w: 800, a: 'middle', fit: 76}) + M(293, 465, p.other, 16, grey(.6), {a: 'middle', fit: 72}) + [V, L, V3, W].map((c, i) => O(176 + i * 46, 514, 16, c)).join('') + O(222, 514, 22, 'none', `stroke="${on(D)}" stroke-width="3"`)
      + R(156, 550, 84, 40, 10, L) + T(198, 578, 'Aa', 26, on(L), {a: 'middle'}) + R(250, 550, 86, 40, 10, grey(.09)) + T(293, 578, 'Aa', 26, on(D), {w: 500, a: 'middle'}) + cursor(224, 572, 1.5),
    moves: ['3 B 0 .45', '4-6 up .3', '7-10 up .4', '11-14 up .52', '16-19 up .64', '20 cur .8 .55', '15 pop 1 .3', '16-17 pulse 1.35 .3', '1-2 pop 1.5 .4'],
    beats: [.4, .52, .64],
  },
  cutout: {
    draw: ({ground, field, paperMan, g, R, O, rot, torn, T, V, V3, WH, D, L, shadow, on}, p) => ground(field.g) + paperMan(30, 5, .7) + [[WH, -24], [V3, -8], [D, 8], [L, 24]].map(([c, r]) => g(`translate(296 334) rotate(${r * .8}) scale(.86)`, R(-22, -150, 44, 150, 4, shadow, 'opacity=".15" transform="translate(3 5)"') + R(-22, -150, 44, 150, 4, c))).join('') + O(296, 322, 5, V)
      + rot(-3, 120, 430, torn(24, 420, 150, 64, WH, {edge: false}) + T(99, 463, p.labels[0], 34, D, {a: 'middle', fit: 126})) + rot(3, 260, 430, torn(196, 404, 136, 64, D) + T(264, 447, p.labels[1], 34, on(D), {a: 'middle', fit: 114})) + rot(-2, 180, 540, torn(36, 500, 288, 84, L) + T(180, 558, p.labels[2], 50, on(L), {a: 'middle', fit: 236})),
    moves: ['1 B 0 .5', '2 pop .55 .3 o=296,322', '3 pop .65 .3 o=296,322', '4 pop .75 .3 o=296,322', '5 pop .85 .3 o=296,322', '7 drop 1.1', '8 drop 1.3', '9 drop 1.6'],
    beats: [1.1, 1.3, 1.6],
  },
});
