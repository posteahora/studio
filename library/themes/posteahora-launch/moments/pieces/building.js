// The video is put together scene by scene. For the wait: "it builds by itself", "a few minutes later".
// Props: title, label (on the video), scenes (how many), ready (how many of them are done at the end), foot, figure, words (two, on the pieces of film). times: when it starts and when it is nearly done.
import {screen, part, glide, mix, shift, BOLT} from '../../draw.js';

export const meta = {duration: 3.2, live: true, opens: true, person: true};
export const defaults = {title: 'Coming together', label: 'your video', scenes: 6, ready: 4, foot: 'Scene by scene', figure: '1→4', words: ['hello', 'zoom']};
/** How far the charge has come, 0 to 1, in four steps. */
const charge = t => .25 * [.35, .7, 1.05, 1.4].reduce((n, at) => n + glide(part(t, at, .32)), 0);
const count = p => Math.max(1, Math.min(99, Math.round(p.scenes))), done = p => Math.max(1, Math.min(count(p), Math.round(p.ready)));
/** The figure on the screen while it charges; it is written by the page with what the storyboard said (data-of). */
const now = (e, q) => { const [ready, all] = e.dataset.of.split('/'); e.textContent = `${Math.min(ready, Math.floor(q * ready + .02))}/${all}`; };

export const mount = screen(defaults, {
  talk: {
    draw: ({ground, field, bub, face, T, within, tile, play, L, D, WH, V, on, hi}, p) => ground(field.g) + [[24, 72, 92, 84, 'bl'], [132, 60, 96, 88, 'br'], [244, 78, 92, 84, 'br'], [58, 176, 92, 80, 'br'], [214, 182, 94, 80, 'bl']].map(([x, y, w, h, t], i) => i === 1 ? bub(x, y, w, h, L, {t, r: 30}) + T(x + w / 2, y + 58, p.figure, 38, on(L), {a: 'middle', fit: 70}) : i === 4 ? bub(x, y, w, h, field.o, {t, r: 30}) + T(x + w / 2, y + 54, 'Aa', 40, on(field.o), {a: 'middle'}) : face(x, y, w, h, {t, r: 30})).join('')
      + bub(62, 288, 236, 250, WH, {t: 'bl', r: 62}) + within(72, 298, 216, 230, {t: null, r: 53}, tile(72, 298, 216, 230)) + play(272, 310, 28, L, on(L)) + T(180, 602, p.foot, 32, field.i, {w: 700, a: 'middle', fit: 304}),
    moves: ['1-2 pop 0 .35 o=26,180', '3-4 pop .12 .35 o=226,172', '5-6 pop .24 .35 o=334,186', '7-8 pop .36 .35 o=148,280', '9-10 pop .48 .35 o=216,286', '11-12 pop 1 .5 o=180,302', '13-14 pop 1.5 .35', '15 up 1.65'],
    beats: [0, 1],
  },
  bolt: {
    draw: ({ground, night, P, clip, R, M, T, shard, V, L, on}, p) => { const place = 'translate(180 326) rotate(-6) scale(1.12) translate(-497 -485)', mark = night.o; return ground(night.g) + `<g transform="${place}">${P(BOLT, 'none', `stroke="${mark}" stroke-width="7"`)}</g>` + clip(R(0, 236, 360, 404, 0, L), `<g transform="${place}">${P(BOLT, night.a)}</g>`) + R(0, 233, 360, 6, 0, night.i)
      + M(336, 222, `${done(p)}/${count(p)}`, 25, night.i, {w: 800, a: 'end', more: `data-of="${done(p)}/${count(p)}"`}) + T(28, 104, p.title, 46, night.i, {fit: 304}) + shard(28, 520, 240, 64, V) + T(48, 564, p.label, 44, on(V), {fit: 190}); },
    moves: ['1.0 draw 0 .7', '5 up .1', '6-7 L 1.75 .35', (t, N) => { const q = charge(t), y = mix(590, 236, q), r = N(2).previousElementSibling.firstElementChild; r.setAttribute('y', y); r.setAttribute('height', Math.max(0, 640 - y)); shift(N(3), 0, y - 236); shift(N(4), 0, y - 236); now(N(4), q); }],
    beats: [.1, 1.75],
  },
  ui: {
    draw: ({ground, night, R, guy, T, M, L, V, D, grey, on}, p) => { const fill = night.o; return ground(night.g) + R(0, 210, 360, 430, 0, fill) + R(0, 204, 360, 8, 0, night.a) + [0, 1, 2, 3, 4, 5, 6].map(i => R(0, 60 + i * 88, i % 2 ? 14 : 26, 3, 0, grey(.55))).join('') + guy(36, 144, .8) + T(40, 112, p.title, 50, night.i, {fit: 290}) + M(40, 146, p.foot, 17, night.i, {fit: 290, more: 'opacity=".6"'})
      + R(238, 176, 102, 60, 16, L) + T(289, 219, `${done(p)}/${count(p)}`, 38, on(L), {w: 900, a: 'middle', fit: 78, more: `data-of="${done(p)}/${count(p)}"`}) + R(60, 524, 240, 56, 12, D) + T(180, 563, p.label, 38, on(D), {a: 'middle', fit: 170}); },
    moves: ['3-9 fade 0 .2', '11 up .1', '12 up .2', '15-16 up 1.85', (t, N) => { const q = charge(t), y = mix(620, 210, q); N(1).setAttribute('y', y); N(1).setAttribute('height', Math.max(0, 640 - y)); for (const i of [2, 13, 14]) shift(N(i), 0, y - 210); shift(N(10), 0, (y - 210) * 1.02); now(N(14), q); }],
    beats: [.1, 1.85],
  },
  cutout: {
    draw: ({ground, field, T, rot, sheet, R, clip, guy, tape, torn, D, WH, V3, L, W, on}, p) => ground(field.g) + T(28, 112, p.title, 48, field.i, {fit: 304})
      + rot(-3, 180, 340, [54, 70, 58].map((x, i) => { const y = 140 + i * 140, back = [V3, L, W][i]; return sheet(x, y, 232, 136, R(x, y, 232, 136, 2, D) + Array.from({length: 8}, (_, j) => R(x + 8 + j * 28.5, y + 7, 16, 11, 3, WH) + R(x + 8 + j * 28.5, y + 118, 16, 11, 3, WH)).join('')
        + clip(R(x + 8, y + 25, 216, 86, 0, W), R(x + 8, y + 25, 216, 86, 0, back) + (i === 1 ? T(x + 116, y + 88, p.figure, 62, on(back), {a: 'middle', fit: 130}) : guy(x + (i ? 20 : 112), y - 6, .29) + T(x + (i ? 206 : 24), y + 80, p.words[i ? 1 : 0], 30, D, {a: i ? 'end' : 'start', fit: 84})))); }).join('') + tape(90, 280, -12) + tape(262, 278, 9) + tape(100, 420, 8) + tape(270, 419, -7))
      + rot(-3, 250, 590, torn(180, 556, 160, 46, L) + T(260, 589, p.label, 28, on(L), {a: 'middle', fit: 134})),
    moves: ['1 up 0', '2.0-19 drop .1', '2.20-39 drop .5', '2.40-59 drop .9', '2.60 pop .8 .25', '2.61 pop .88 .25', '2.62 pop 1.2 .25', '2.63 pop 1.28 .25', '3 drop 1.65'],
    beats: [.1, 1.65],
  },
});
