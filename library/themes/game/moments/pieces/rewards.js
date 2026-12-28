// Rewards fly up from behind the speaker, as many as the figure says, and the figure counts on. For a result, a sum, a number of clients.
// Props: value, unit, label. times: when the figure is said.
import {shared} from '../../parts.js';

export const meta = {duration: 4, live: true, opens: true, person: true, says: true};
export const defaults = {value: 40, unit: '', label: 'orders from one reel'};

export const mount = shared(defaults, {beats: [.6], draw(k, {value, unit, label}, t, {left}) {
  const {live, person, R, N, Y, prize, range, hash, stay, enter, plate, T, M, ink, fs, ss, count, soft, part, bye, over, is, pad, g} = k, q = stay(t, .4, .4, left), n = Math.max(6, Math.min(26, Math.round(Number(value) || 0)));
  return live() + R(0, 0, 360, 640, N, 0, .32 * q) + bye(left, range(n).map(i => { const u = t - .6 - i * 1.6 / n; if (u < 0 || u > 1.5) return ''; const way = (hash(i) - .5) * 1.5, v = 360 + 170 * hash(i + 5); return prize(180 + Math.sin(way) * 330 * u, 420 - v * u + 330 * u * u, .9 + .7 * hash(i + 11), t, i); }).join('')) + person() + bye(left, enter(t, .6, plate(28, 390, 304, 94) + T(180, 390 + is(50, 50, 50, 50, 52), `${count(value, soft(part(t, .6, 1.6)))}${unit ? ` ${unit}` : ''}`, fs(44), ink.hot, {a: 'middle', of: `${value}${unit ? ` ${unit}` : ''}`, fit: 304 - 2 * pad}) + M(180, 390 + is(78, 78, 78, 78, 78), label, ss(22), ink.ink, {a: 'middle', fit: 304 - 2 * pad}), {y: 436})) + over();
}}, {shot: true, stands: 4});
