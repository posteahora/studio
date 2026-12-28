// A question to the viewer with two to four answers; the right one, if there is one, lights up. A full screen.
// Props: question (three to seven words), items (the answers), right (its number, 0 for a question to all). times: each answer, then the right one.
import {piece} from '../../kit.js';

export const meta = {duration: 4.6, live: true, says: true};
export const defaults = {question: 'What makes people stay?', items: ['The first line', 'The music', 'The price'], right: 1};

export const mount = piece(defaults, {beats: [.6, 1.1, 1.6, 2.1, 3], draw(k, {question, items, right}, t) {
  const {scene, is, look, balloon, wrap, T, K, W, Y, C, P, H, row, g, slam, mid, caps, big, words, part, sparks, blend, D} = k, list = items.slice(0, 4), n = list.length, end = [.6, 1.1, 1.6, 2.1][n - 1] + .9, w = wrap(caps(question), is(38, 38, 38, 29), is(232, 232, 232, 214), 3), known = right > 0 && t > end, h = Math.min(56, 210 / n - 10), y = i => 304 + i * (h + 12);
  return scene(t, {cy: 200, f: is(C, C, C)}) + slam(t, .05, 180, 176, is(() => k.burst(180, 184, 168, 108, W, {n: 19, seed: 6}), () => balloon(180, 176, 156, 82, 90, 288), () => balloon(180, 176, 156, 82, 90, 288), () => k.burst(180, 184, 172, 112, W, {n: 23, seed: 3, drop: 0}))() + w.rows.map((r, i) => T(180, 180 + (i - (w.rows.length - 1) / 2) * w.size * 1.08 + mid(w.size), r, w.size, K, {a: 'middle', fit: 240})).join(''))
    + list.map((s, i) => { const yes = known && i === right - 1, no = known && !yes; return g({o: no ? 1 - .55 * part(t, end, .3) : 1, at: [180, y(i) + h / 2], s: yes ? 1 + .06 * Math.sin(Math.min(1, (t - end) / .35) * Math.PI) : 1}, row(t, .6 + i * .5, 34, y(i), 292, h, s, {sign: yes ? 'check' : i + 1, i, size: 25, lit: yes})); }).join('') + (right > 0 ? sparks(t, end, 180, y(right - 1) + h / 2, 160, 14, is(K, K, K, P)) : '');
}});
