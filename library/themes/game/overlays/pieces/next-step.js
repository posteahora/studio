// The step the speaker is at now, with the steps before it done. Over the head.
// Props: number, of (up to 6), text (two to four words).
import {shared} from '../../parts.js';

export const meta = {duration: 3, live: true, over: true, tall: true, says: true};
export const defaults = {number: 2, of: 4, text: 'Film near a window'};

export const mount = shared(defaults, {draw(k, {number, of, text}, t) {
  const {plate, badge, M, ink, ss, enter, small, wide, range, D, N, Y, Q, N3, pop, pad, ease, g, prize} = k, n = Math.max(1, Math.min(6, Number(of) || 1)), now = Math.min(n, Number(number) || 1), z = ss(24), w = Math.min(312, wide(text, z, small) + 2 * pad + 8), step = 44, x0 = 180 - (n - 1) * step / 2, q = ease(t, .5, .5);
  return enter(t, 0, D([[x0, 100], [x0 + (n - 1) * step, 100]], N, 12) + D([[x0, 100], [x0 + (now - 2 + q) * step, 100]], Y, 6, now > 1 ? 1 : 0) + range(n).map(i => badge(x0 + i * step, 100, i === now - 1 ? 14 + 3 * q : 11, i < now - 1 ? 'check' : i + 1, i < now - 1 ? k.G : i === now - 1 ? Y : Q)).join(''), {y: 100, far: -1}) + enter(t, .35, plate(180 - w / 2, 128, w, 38) + M(180 + (k.look === 'world' ? 3 : 0), 147 + z * .36, text, z, ink.ink, {a: 'middle', fit: w - 20}), {y: 147, far: -.6});
}}, {over: true});
