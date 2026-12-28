// A talk in messages: two voices, one after the other. For a script of a sale, a scene from life, a question and its answer. A full screen.
// Props: title, items (two to four messages; the first, third stand on the left, the others on the right), names (two; may be empty). times: when each message is said.
import {shared} from '../../parts.js';

export const meta = {duration: 4.8, live: true, says: true};
export const defaults = {title: 'How to say no', items: ['Can you do it by tonight?', 'I can by Thursday', 'And if we pay more?', 'Then I move another client'], names: ['Client', 'You']};
const AT = [.5, 1.3, 2.1, 2.9];

export const mount = shared(defaults, {beats: AT, draw(k, {title, items, names}, t) {
  const {scene, over, heading, plate, F, N, N2, W, Y, S, S3, L, M, on, ink, lines, wrap, ss, low, enter, small, pad, is, look, note, range, R, O, part, shaded, pixels} = k, list = items.slice(0, 4), z = ss(23), lead = is(1.6, 1, 1.6, 1.14, 1.14), y0 = low(title) + (names[0] || names[1] ? 52 : 30), boxes = []; let y = y0;
  for (const s of list) { const r = wrap(s, z, 236 - 2 * pad + 20, 3, small), wide = Math.max(...r.rows.map(row => k.wide(row, r.size, small))), h = 28 + r.size * (1 + (r.rows.length - 1) * lead); boxes.push({s, r, y, h, w: Math.min(256, wide + 2 * pad)}); y += h + 20; }
  const over1 = Math.max(0, y - 20 - 494), squeeze = boxes.length > 1 ? Math.min(14, over1 / (boxes.length - 1)) : 0;
  return scene(t, {calm: true}) + heading(t, title) + (names[0] ? note(30, y0 - 14, names[0], 18, W, {fit: 140}) : '') + (names[1] ? note(330, y0 - 14, names[1], 18, look === 'platformer' || look === 'mobile' ? W : Y, {a: 'end', fit: 140}) : '') + boxes.map(({s, r, y, h, w}, i) => { const mine = i % 2, x = mine ? 332 - w : 28, yy = y - squeeze * i, a = AT[i], c = mine ? Y : undefined, tail = mine ? [[332 - 34, yy + h - 2], [332 - 12, yy + h - 2], [332 - 8, yy + h + 13]] : [[40, yy + h - 2], [62, yy + h - 2], [36, yy + h + 13]], typing = t > a - .35 && t < a;
      return (typing ? enter(t, a - .35, plate(mine ? 270 : 28, yy, 62, 34, c) + range(3).map(j => (pixels ? R : (px, py, pw, ph, col) => O(px + 3.5, py + 3.5, 4, col))((mine ? 270 : 28) + 16 + j * 13, yy + 14 - 3 * Math.sin(t * 14 - j), 7, 7, c ? on(Y) : ink.ink)).join(''), {x: mine ? 300 : 58, y: yy + 17, far: .3}) : '') + enter(t, a, (look === 'quest' || look === 'arcade' ? '' : F(tail, c ?? is(W, N2, N, W, N), {stroke: N, sw: 7, under: true})) + plate(x, yy, w, h, c) + (look === 'quest' || look === 'arcade' ? '' : F(tail, c ?? is(W, N2, N, W, N))) + lines(M, x + pad, yy + 14 + r.size * is(1, .74, 1, .86, .86), s, z, c ? on(Y) : ink.ink, {room: 236 - 2 * pad + 20, most: 3, lead}), {x: x + w / 2, y: yy + h / 2, far: .35}); }).join('') + over();
}}, {exact: ['names']});
