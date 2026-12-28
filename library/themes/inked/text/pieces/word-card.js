// A new word, how it sounds, what it means and the word in a sentence. A full screen.
// Props: word, sound (may be left out), meaning, example. times: the word, its meaning, the example.
import {piece} from '../../kit.js';

export const meta = {duration: 4.4, live: true, says: true};
export const defaults = {word: 'aprovechar', sound: 'a-pro-ve-CHAR', meaning: 'to make the most of', example: 'Aprovecha la luz de la mañana'};

export const mount = piece(defaults, {beats: [.15, 1.1, 2.1], draw(k, {word, sound, meaning, example}, t) {
  const {is, look, scene, R, A, C, D, W, Y, K, P, H, slam, thrown, pop, shout, tag, balloon, lines, words, small, big, note, g, pane, box, focus, dots, blend, opened, part, wrap, mid, quake, burst} = k, say = (s, x, y, z, room, c = K, face = small) => { const w = wrap(s, z, room, 3, face); return w.rows.map((r, i) => words(face, x, y + (i - (w.rows.length - 1) / 2) * w.size * 1.14 + mid(w.size), r, w.size, c, {a: 'middle', fit: room})).join(''); };
  const ground = look === 'novel' ? R(0, 0, 360, 640, A) + pane(box(13, 13, 334, 268), R(0, 0, 360, 300, C) + focus(180, 170, 150, 74, 60, W, t, .024)) + opened(part(t, 1, .35), pane(box(13, 293, 334, 334), R(0, 290, 360, 350, D) + dots(blend(D, C, .5), 293, 340, 5, .4)), {y: 285, h: 350}) : scene(t, {cy: 190, f: is(C)});
  return ground + g(quake(t, .35), slam(t, .15, 180, 176, g({x: 180, y: 176, turn: is(-5, 0, -2, -5)}, look === 'half' ? (() => { const z = k.sized(word, 62, 270), w = k.wide(word, z) + 36; return k.plate(-w / 2, -48, w, 96, Y) + k.T(0, mid(z), word, z, K, {a: 'middle', fit: w - 14}); })() : shout(0, 24, word, 72, Y, {a: 'middle', fit: 304})))) + (sound ? thrown(t, .55, tag(180, 232, sound, 20, {f: is(K, W, W, K)}), {dx: 360}) : '')
    + pop(t, 1.1, 180, 336, balloon(180, 336, 146, 44, 120, 272) + say(meaning, 180, 336, 27, 240)) + thrown(t, 2.1, look === 'novel' ? k.plate(34, 416, 292, 74, Y) + say(example, 180, 453, 23, 266) : g({x: 180, y: 452, turn: is(-2, 0, 1, -3)}, k.plate(-152, -36, 304, 72, is(Y, Y, W, P)) + say(example, 0, 0, 23, 276, is(K, K, K, k.on(P)))));
}});
