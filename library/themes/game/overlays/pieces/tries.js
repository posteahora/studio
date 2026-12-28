// So many tries, and one is spent: hearts that go out one by one. Over the head.
// Props: count (up to 5), lost, label.
import {shared} from '../../parts.js';

export const meta = {duration: 3, live: true, over: true, tall: true, says: true};
export const defaults = {count: 3, lost: 2, label: 'seconds to hook them'};

export const mount = shared(defaults, {draw(k, {count, lost, label}, t) {
  const {enter, range, heart, P, g, note, N, W, H, Q, shake, part, look, pop, pixels} = k, n = Math.max(1, Math.min(5, Number(count) || 3)), gone = Math.max(0, Math.min(n, Number(lost) || 0)), step = 62, x0 = 180 - (n - 1) * step / 2;
  const one = (x, y, full) => pixels ? heart(x, y, 5, full) : g({x: x - 26, y: y - 24, s: 2.15}, P('M12 21C5 15.500 2 12 2 8.200A5.200 5.200 0 0 1 12 6a5.200 5.200 0 0 1 10 2.200C22 12 19 15.500 12 21Z', full ? H : Q, {stroke: N, sw: 3.4, under: true}));
  return enter(t, 0, range(n).map(i => { const a = .8 + (n - 1 - i) * .55, out = i >= n - gone && t > a, q = part(t, a, .3); return g({at: [x0 + i * step, 112], s: out ? 1 + .35 * Math.sin(Math.PI * q) : 1 + .05 * Math.sin(t * 6 + i), x: out ? shake(t, a, 5) : 0}, one(x0 + i * step, 112, !out)); }).join(''), {y: 112, far: -1}) + enter(t, .3, note(180, 172, label, 22, W, {a: 'middle', fit: 304}), {y: 168, far: .4});
}}, {over: true});
