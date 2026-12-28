// A book and what to take from it: its cover drawn, the ideas one by one. A full screen.
// Props: images (one: the cover), title, author, items (two or three ideas of three to six words). times: each idea.
import {piece} from '../../kit.js';

export const meta = {duration: 5, live: true, says: true};
export const defaults = {images: [], title: 'The quiet kitchen', author: 'Ana Rey', items: ['Cook the same dish ten times', 'Write down every mistake', 'Taste before you add salt']};

export const mount = piece(defaults, {beats: [.9, 1.9, 2.9], draw(k, {title, author, items}, t) {
  const {is, look, scene, shown, F, K, W, A, C, D, Y, P, H, T, M, g, slam, lines, words, small, big, wrap, row, line, blend, tag, thrown, note} = k, list = items.slice(0, 3), a = [.9, 1.9, 2.9], w = 128, h = 176, x = 30, y = 92;
  const cover = g({x: x + w / 2, y: y + h / 2, turn: is(-6, -3, -4, -6)}, F([[-w / 2 + 12, -h / 2 + 10], [w / 2 + 14, -h / 2 + 10], [w / 2 + 14, h / 2 + 12], [-w / 2 + 12, h / 2 + 12]], W, {stroke: K, sw: 4}) + [0, 1, 2].map(i => line([[w / 2 + 3 + i * 4, -h / 2 + 12], [w / 2 + 3 + i * 4, h / 2 + 10]], K, 1.2)).join('') + shown(0, -w / 2, -h / 2, w, h, {slope: 0, how: 'own'}) + line([[-w / 2 + 11, -h / 2], [-w / 2 + 11, h / 2]], K, 4));
  const o = wrap(k.caps(title), 34, 158, 3), rows = o.rows, colour = is(W, W, K, K);
  return scene(t, {cy: 180, f: is(C, C), calm: true}) + slam(t, .1, 100, 180, cover) + thrown(t, .3, rows.map((r, i) => is(k.edged, k.edged, T, k.edged)(184, y + 44 + i * o.size * 1.1, r, o.size, colour, {fit: 162})).join('') + tag(184 + Math.min(150, k.tagWide(author, 18)) / 2, y + 60 + rows.length * o.size * 1.1, author, 18, {room: 150, f: is(K, Y, Y, K)}), {dx: 360})
    + list.map((s, i) => { const h2 = 62, Q = 300 + i * 68, z = wrap(s, 20, 224, 2, small); return thrown(t, a[i], g({x: 180, y: Q + h2 / 2, turn: is(i % 2 ? .8 : -1, 0, i % 2 ? .8 : -.8, -2)}, k.plate(-154, -h2 / 2, 308, h2 - 6, is(K, A, W, W)) + T(-126, k.mid(34) - 3, i + 1, 34, is(Y, H, H, P), {a: 'middle', fit: 40}) + z.rows.map((r, j) => M(-98, (j - (z.rows.length - 1) / 2) * z.size * 1.12 + z.size * .3 - 3, r, z.size, is(W, K, K, K), {fit: 236})).join('')), {dx: i % 2 ? 360 : -360}); }).join('');
}});
