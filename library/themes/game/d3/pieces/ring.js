// One share of a whole as a ring that fills, with its figure in the middle. A full screen.
// Props: value (a percent, 0 to 100), label (a short line), note (may be left out). times: when the figure is said.
import {shared} from '../../parts.js';

export const meta = {duration: 3.8, live: true, opens: true, says: true};
export const defaults = {value: 72, label: 'watch without sound', note: 'so write it on the screen'};

export const mount = shared(defaults, {beats: [.4], draw(k, {value, label, note: small}, t) {
  const {scene, over, range, F, O, N, N2, Y, W, S, Q, X, note, fs, soft, part, count, clamp, look, block, R, prize, lines, g, is, pop, orb} = k, v = clamp(Number(value) / 100 || 0), q = soft(part(t, .4, 1.3)), n = 20, cx = 180, cy = 236, r = 104, full = v * q * n, flat = look === 'world' || look === 'mobile';
  const seg = (i, c, z = 1) => { if (!flat) { const a = -Math.PI / 2 + (i + .5) * 2 * Math.PI / n, x = cx + r * Math.cos(a), y = cy + r * Math.sin(a), u = 11 * z; return look === 'arcade' ? R(x - u, y - u, 2 * u, 2 * u, c) : block(x - u, y - u, 2 * u, 2 * u, c, 3); } const a = -Math.PI / 2 + (i + .1) * 2 * Math.PI / n, b = -Math.PI / 2 + (i + .9 * z) * 2 * Math.PI / n, p = (R1, w) => [Math.cos(w) * R1 + cx, Math.sin(w) * R1 + cy]; return F([p(r + 17, a), p(r + 17, (a + b) / 2), p(r + 17, b), p(r - 17, b), p(r - 17, (a + b) / 2), p(r - 17, a)], c); };
  return scene(t, {calm: true}) + (flat ? O(cx, cy, r + 23, N) + O(cx, cy, r - 23, look === 'mobile' ? k.S2 : N2) : O(cx, cy, r + 27, N, {o: look === 'arcade' ? 0.001 : .9})) + range(n).map(i => { const z = clamp(full - i); return seg(i, look === 'arcade' ? k.N3 : k.N3) + (z > 0 ? seg(i, Y, flat ? Math.max(.12, z) : 1) : ''); }).join('') + X(cx, cy + fs(66) * is(.5, .28, .5, .34, .35), `${count(value, q)}%`, fs(66), W, {a: 'middle', of: `${value}%`, fit: 148, e: 6}) + k.slide(t, 1, 0, 30, lines(X, 180, is(414, 398, 414, 410, 410), label, is(26, 48, 26, 38, 46), look === 'arcade' ? Y : W, {a: 'middle', room: 304, most: 2, e: 5}) + '') + (small ? k.slide(t, 1.4, 0, 20, note(180, 490, small, 20, look === 'arcade' ? S : W, {a: 'middle', fit: 304})) : '') + over();
}});
