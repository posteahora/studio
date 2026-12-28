// What a client said, with the stars they gave. Under the face.
// Props: name, text (up to ten words), stars (1 to 5).
import {shared} from '../../parts.js';

export const meta = {duration: 4, live: true, over: true, tall: true, says: true};
export const defaults = {name: 'Vera, bakery', text: 'Three orders in the first week', stars: 5};

export const mount = shared(defaults, {draw(k, {name, text, stars}, t) {
  const {plate, lines, M, ink, ss, enter, small, pad, wrap, range, pop, star, gold, look, is, Y, R} = k, z = ss(24), lead = is(1.5, .98, 1.5, 1.08, 1.1), w = wrap(text, z, 312 - 2 * pad, 2, small), h = 62 + w.rows.length * w.size * lead, y = 488 - h, x = 24 + pad, n = Math.max(0, Math.min(5, Math.round(Number(stars))));
  return enter(t, 0, plate(24, y, 312, h) + range(5).map(i => { const sx = x + 11 + i * 27, sy = y + 23, on = i < n; return (on ? '' : star(sx, sy, 2.2, false)) + (on ? pop(t, .35 + i * .12, sx, sy, look === 'mobile' || look === 'world' ? gold(sx, sy, 10, Y, 2) : star(sx, sy, 2.2)) : ''); }).join('') + lines(M, x, y + 42 + w.size, text, z, ink.ink, {room: 312 - 2 * pad, lead}) + M(336 - pad, y + 29, name, ss(16), ink.dim, {a: 'end', fit: 130}), {y: y + h / 2});
}}, {over: true});
