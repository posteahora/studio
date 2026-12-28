// A book, a film or a course: its cover, who made it and what is worth taking from it. A full screen.
// Props: title, author, items (two or three thoughts), images (the cover). times: when each thought is said.
import {shared} from '../../parts.js';

export const meta = {duration: 4.6, live: true, says: true};
export const defaults = {title: 'The quiet kitchen', author: 'Ana Rey', items: ['Cook the same dish ten times', 'Write down every mistake', 'Taste before you add salt'], images: []};
const AT = [.9, 1.7, 2.5];

export const mount = shared(defaults, {beats: AT, draw(k, {title, author, items}, t) {
  const {scene, over, shown, X, lines, note, badge, plate, M, ink, fs, ss, enter, pop, slide, g, soft, part, W, L, N, R, is, S, H, G, range, wrap, small, look, F} = k, list = items.slice(0, 3), n = list.length, y0 = 104, w = 126, h = 158, y1 = y0 + h + 28, step = (494 - y1) / Math.max(1, n), sway = 1.5 * Math.sin(t * 1.6);
  return scene(t, {calm: true}) + enter(t, .05, g({at: [28 + w / 2, y0 + h / 2], turn: -3 + sway}, range(3).map(i => R(28 + 7 + i * 4, y0 + 6 + i * 3, w, h - 4, i % 2 ? N : L)).join('') + shown(0, 28, y0, w, h, 1.2 - .15 * soft(part(t, 0, 3)))), {x: 91, y: y0 + h / 2}) + slide(t, .3, 60, 0, lines(X, 184, y0 + 44, title, fs(33), W, {room: 150, most: 4, e: 5}) + note(184, y0 + h - 8, author, 19, look === 'platformer' || look === 'mobile' ? W : k.Y, {fit: 150}))
    + list.map((s, i) => { const y = y1 + step * i, hh = step - 12; return enter(t, AT[i], plate(28, y, 304, hh) + badge(58, y + hh / 2, Math.min(15, hh * .28), i + 1, [S, H, G][i]) + (() => { const lead = is(1.5, .98, 1.5, 1.12, 1.12), z = Math.min(ss(21), (hh - is(12, 6, 10, 10, 10)) / 2 / lead), r = wrap(s, z, 224, 2, small), top = y + hh / 2 - (r.rows.length - 1) * r.size * lead / 2; return lines(M, 88, top + r.size * is(.5, .3, .5, .36, .36), s, z, ink.ink, {room: 224, most: 2, lead}); })(), {y: y + hh / 2}); }).join('') + over();
}});
