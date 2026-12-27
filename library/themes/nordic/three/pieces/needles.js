// Growth as a row of needles that get longer, the last one heavy; heights are true to the figures. Props: title, values (four to twelve numbers in one
// string), said (the last one as it is said: "41"). times: when the growth starts, when the last value is said.
import {amountOf, countUp, listOf} from '../../charts.js';
import {glide, mix, part, solid} from '../../solid.js';

export const meta = {duration: 4, opens: true, says: true};
export const defaults = {title: 'Orders a month', values: '12 14 13 17 19 23 22 28 33 41', said: '41'};

export const mount = solid(defaults, {
  beats: [.5, 2.3],
  build(k, p, s) {
    s.floor(-4.4, .22); const v = listOf(p.values, 12).map(n => Math.max(0, n)), most = Math.max(1e-9, ...v), n = v.length, first = v[0] ?? 0, last = amountOf(p.said) || 1;
    const all = v.map((value, i) => { const on = i === n - 1, body = s.add(s.rod([0, 0, 0], [0, 1, 0], on ? .2 : .05, on ? k.M : k.quiet)), head = s.add(s.ball(on ? .42 : .16, on ? k.M : k.quiet)); return {body, head, h: 8.9 * value / most, x: -4.3 + i * 8.55 / Math.max(1, n - 1)}; });
    return (t, now) => {
      all.forEach(({body, head, h, x}, i) => { const q = glide(part(t, .3 + i * 1.2 / Math.max(1, n), .8)), top = -4.4 + Math.max(.002, h * q); body.to([x, -4.4, 0], [x, top, 0]); s.put(head, x, top, 0); head.visible = q > 0; });
      const q = glide(part(now, 0, 3)); s.camera.position.set(mix(-13, -1.5, q), mix(1, 3.5, q), mix(21, 25.5, q)); s.camera.lookAt(0, -.2, 0);
      return {front: k.ups(24, 110, p.title, k.K, t, .3) + k.up(24, 186, countUp(p.said, mix(Math.min(1, first / last), 1, glide(part(t, .5, 1.8)))), 84, k.K, t, .4)};
    };
  },
});
