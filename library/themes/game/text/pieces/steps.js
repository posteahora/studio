// Three steps, one after the other, as the way through a level. A full screen.
// Props: title, items (three, one or two words each). times: when each step is said.
import {piece} from '../../kit.js';

export const meta = {duration: 4, live: true, says: true};
export const defaults = {title: '3 steps', items: ['Pick a topic', 'Film it', 'Post today']};

export const mount = piece(defaults, {
  platformer: {
    draw(k, {title, items}, t) {
      const {sky, hill, ground, X, M, turf, block, T, coin, g, hop, drop, plus, N, W, sprite} = k, at = [.5, 1.4, 2.3], spots = [[24, 424], [96, 322], [168, 220]];
      return sky(t) + hill(330, 600, 260) + ground(568) + X(28, 122, title, 27, W, {fit: 300})
        + spots.map(([x, y], i) => { const mid = x + 84; return drop(t, at[i] - .35, turf(x, y, 168), {far: 500}) + hop(t, at[i], block(x + 4, y - 44, 34, 36) + T(x + 22, y - 17, i + 1, 20, N, {a: 'middle'}) + M(x + 48, y - 18, items[i], 14, N, {fit: Math.min(330 - x - 48, 152)})) + plus(t, at[i] + .3, mid, y - 60) + coin(x + 150, y - 60 - 26 * k.soft(k.part(t, at[i] + .3, .35)) + 600 * k.part(t, at[i] + .7, .01), 2.4, t); }).join('')
        + [262, 296, 330].map((x, i) => t > at[i] + .2 ? coin(x, 540, 3, t + i * .1) : g({o: .35}, sprite('coin', x, 540, 3))).join('');
    },
    beats: [.5, 1.4, 2.3],
  },
  quest: {
    draw(k, {title, items}, t) {
      const {parchment, T, N, D, B, tree, block, pop, px, S, Y, M, ease, along, clip, sprite, slide, blink, H, H2} = k, at = [.6, 1.5, 2.4], way = [[76, 196], [264, 196], [264, 304], [108, 304], [108, 412], [262, 412], [262, 470]], reach = [.02, .5, .86];
      const q = Math.max(ease(t, .15, .5) * reach[0], reach[0] + (reach[1] - reach[0]) * ease(t, at[0] + .3, .75), t > at[1] + .2 ? reach[1] + (reach[2] - reach[1]) * ease(t, at[1] + .3, .75) : 0, t > at[2] + .2 ? reach[2] + (1 - reach[2]) * ease(t, at[2] + .3, .7) : 0), [hx, hy] = along(way, q);
      return parchment() + slide(t, .05, 0, -40, T(28, 134, title, 50, N, {fit: 300})) + tree(314, 130, 4) + tree(38, 300, 4) + tree(316, 372, 4) + tree(48, 480, 4) + D(way, B, 8, q, {dash: [12, 12]})
        + px(['x...x', '.x.x.', '..x..', '.x.x.', 'x...x'], 244, 452, 7.5, {x: H2})
        + [[76, 196], [264, 304], [108, 412]].map(([x, y], i) => pop(t, at[i], x, y, block(x - 21, y - 21, 42, 42, [S, H, Y][i]) + T(x + 1, y + 13, i + 1, 42, N, {a: 'middle'}) ) + slide(t, at[i] + .1, 0, 14, M(i === 1 ? 286 : x - 22, y - 32, items[i], 30, N, {a: i === 1 ? 'end' : 'start', fit: 210}))).join('')
        + (t > at[0] + .3 ? sprite('gem', hx, hy - 20 - (blink(t, 3) ? 3 : 0), 2.4) : '');
    },
    beats: [.6, 1.5, 2.4],
  },
  arcade: {
    draw(k, {title, items}, t) {
      const {night, scan, T, M, W, Y, S, H, N2, N3, Q, R, typed, blink, bar, range} = k, at = [.5, 1.35, 2.2], inks = [Y, S, H], done = at.filter(a => t > a + .3).length;
      return night(t) + T(180, 150, title, 32, Y, {a: 'middle', fit: 300}) + items.map((s, i) => { const y = 226 + i * 76, on = t >= at[i], now = on && (i === 2 || t < at[i + 1]); return (now ? R(20, y - 34, 320, 58, N2) + R(20, y - 34, 6, 58, inks[i]) : '') + T(36, y + 4, `${i + 1}`, 28, on ? inks[i] : N3) + M(82, y + 2, typed(s.toUpperCase(), t, at[i], 24), 19, W, {of: s.toUpperCase(), fit: 246}) + range(20).map(j => R(28 + j * 15.4, y + 32, 8, 4, N3)).join(''); }).join('')
        + bar(32, 452, 296, 18, 12, 4 * done, inks[Math.max(0, done - 1)]) + (done === 3 && blink(t) ? M(180, 502, '100 %', 15, S, {a: 'middle'}) : done < 3 ? M(180, 502, `${done}/3`, 15, Q, {a: 'middle'}) : '') + scan();
    },
    beats: [.5, 1.35, 2.2],
  },
  mobile: {
    draw(k, {title, items}, t) {
      const {R, G, G3, N, L, X, W, S, Y, O, H, orb, T, pop, ease, curve, D, gold, blend, along, slide} = k, back = blend(G, G3, .22), at = [.5, 1.4, 2.3];
      const road = curve([[92, 436], [310, 430], [318, 336], [186, 312]], [[186, 312], [60, 286], [90, 210], [236, 196]]), q = Math.max(.0, .56 * ease(t, at[0] + .3, .7), t > at[1] ? .56 + .44 * ease(t, at[1] + .3, .7) : 0);
      return R(0, 0, 360, 640, G) + O(40, 180, 70, back) + O(330, 420, 90, back) + O(30, 560, 80, back) + O(300, 600, 40, back) + D(road, N, 40, 1, {cap: 'round'}) + D(road, blend(N, L, .2), 28, 1, {cap: 'round', dash: [1, 36]}) + D(road, L, 28, q, {cap: 'round', dash: [1, 36]})
        + slide(t, 0, 0, -40, X(28, 132, title, 44, W, {fit: 300}))
        + [[92, 436, H, 28, 498, 'start', 210], [186, 312, S, 138, 322, 'end', 118], [236, 196, Y, 190, 206, 'end', 166]].map(([x, y, c, tx, ty, a, fit], i) => pop(t, at[i], x, y, orb(x, y, 37, c) + T(x, y + 15, i + 1, 42, W, {a: 'middle', stroke: N, sw: 4})) + pop(t, at[i] + .12, tx, ty, X(tx, ty, items[i], 30, W, {a, fit, e: 5}))).join('')
        + pop(t, at[2] + .4, 300, 146, gold(300, 146, 19)) + pop(t, at[2] + .5, 330, 172, gold(330, 172, 12));
    },
    beats: [.5, 1.4, 2.3],
  },
  world: {
    draw(k, {title, items}, t) {
      const {streets, D, N, Y, S, R, T, W, pin, arrow, ease, along, pop, slide, X, g, H} = k, at = [.5, 1.4, 2.3], way = [[76, 486], [66, 420], [208, 396], [196, 268], [312, 250], [306, 186]];
      const q = .24 * ease(t, .15, .5) + (t > at[0] ? .33 * ease(t, at[0] + .3, .8) : 0) + (t > at[1] ? .43 * ease(t, at[1] + .3, .8) : 0), [ax, ay] = along(way, q), [bx, by] = along(way, q + .01), turn = Math.atan2(by - ay, bx - ax) * 180 / Math.PI + 90;
      return g({at: [180, 320], s: 1.06 - .03 * k.part(t, 0, 4)}, streets()) + D(way, N, 20, 1, {cap: 'round', o: .35}) + D(way, N, 20, q, {cap: 'round'}) + D(way, Y, 11, q, {cap: 'round'})
        + R(0, 0, 360, 144, N) + slide(t, 0, -60, 0, T(28, 130, title, 42, W, {fit: 300})) + (q < .995 && q > 0 ? arrow(ax, ay, 1, turn) : '')
        + [[66, 420, Y, 96, 452, 'start'], [198, 300, S, 172, 296, 'end'], [306, 196, H, 280, 192, 'end']].map(([x, y, c, tx, ty, a], i) => { const u = k.part(t, at[i], .35); return u <= 0 ? '' : g({y: -70 * (1 - u) ** 2}, pin(x, y, 1.25, c, i + 1)) + slide(t, at[i] + .1, a === 'end' ? 20 : -20, 0, X(tx, ty, items[i], 33, W, {a, fit: a === 'end' ? tx - 24 : 226, e: 4})); }).join('');
    },
    beats: [.5, 1.4, 2.3],
  },
}, {exact: ['items']});
