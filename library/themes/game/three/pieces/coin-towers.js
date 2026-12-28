// Amounts as towers of coins that grow one coin after the other; the tallest is topped with a star. Props: items ([label, value, what is written]), two to four, title.
// times: when each tower is said. One tower is as many times taller than another as its value is larger.
import {PI, clamp, land, mix, part, range, solid} from '../../solid.js';

export const meta = {duration: 4.2, opens: true, says: true};
export const defaults = {title: 'What comes in', items: [['January', 4, '$400'], ['February', 7, '$700'], ['March', 14, '$1400']]};
const BEATS = [.4, .9, 1.4, 1.9];

export const mount = solid(defaults, {
  beats: BEATS,
  build(k, p, s) {
    const items = p.items.slice(0, 4).map(i => Array.isArray(i) ? i : [i]).map(([label, value, said]) => ({label, value: Math.max(0, Number(value) || 0), said: said ?? value})), most = Math.max(...items.map(i => i.value), 1e-9), n = items.length, gap = 9.2 / n, r = Math.min(1.2, gap * .4), high = .5, best = items.findIndex(i => i.value === most); s.ground(-6);
    const towers = items.map((it, i) => { const count = Math.max(it.value > 0 ? 1 : 0, Math.round(it.value / most * 15)); return {...it, x: (i - (n - 1) / 2) * gap, count, coins: range(count).map(() => s.add(s.coin(r, high - .1)))}; });
    return (t, now) => {
      const fronts = []; s.look([0, 4.5, 26], [0, -.4, 0]);
      towers.forEach((o, i) => {
        const a = BEATS[i], tops = o.coins.map((c, j) => { const at = a + j / 15 * .8, q = part(t, at, .2); c.visible = q > 0; c.position.set(o.x + (((j * 7) % 5) - 2) * .035, -5.75 + j * high + 5 * (1 - q * q), 0); c.rotation.y = j * 1.3; return q > 0 ? j + 1 : 0; }), top = -5.9 + Math.max(0, ...tops) * high, [x, y] = s.at(o.x, top + .4, 0), [, foot] = s.at(o.x, -6, 1.6), done = a + o.count / 15 * .8;
        fronts.push(k.pop(t, done, x, y - 14, k.X(x, y - 10, o.said, k.size * .74, i === best ? k.Y : k.W, {a: 'middle', fit: gap * 33 - 6})), k.pop(t, a, x, foot + 18, k.X(x, foot + 22, o.label, k.size * .52, k.W, {a: 'middle', fit: gap * 33 - 6, e: 3.4})));
        if (i === best) fronts.push(k.pop(t, done + .2, x, y - 56, k.pixels ? k.star(x, y - 58, 3.4) : k.gold(x, y - 56, 19)));
      });
      return {front: k.title(p.title, t, .05, {by: k.size * .9}) + fronts.join('')};
    };
  },
});
