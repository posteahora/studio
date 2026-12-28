// The next part of the video begins: its number and its name. A full screen, short.
// Props: number, of (how many there are, may be left out), title (one to four words). times: when the name is said.
import {piece} from '../../kit.js';

export const meta = {duration: 2.6, live: true, says: true};
export const defaults = {number: 2, of: 3, title: 'The first line'};
const total = (n, of) => Math.max(0, Math.min(6, Math.round(Number(of) || 0)));

export const mount = piece(defaults, {
  platformer: {
    draw(k, {number, of, title}, t) {
      const {sky, ground, hill, X, W, Y, N, S3, lines, tileWide, built, part, hop, block, range, coin, sprite} = k, n = total(number, of), u = 34, now = Number(number);
      return sky(t) + hill(60, 600, 240) + hill(330, 600, 160) + ground(568) + built(number, 180, 134, u, part(t, .1, .7)) + hop(t, .7, lines(X, 180, 386, title, 30, W, {a: 'middle', room: 300})) + range(n).map(i => { const x = 180 + (i - (n - 1) / 2) * 50; return hop(t, .2 + i * .08, block(x - 17, 500, 34, 34, i < now ? Y : S3) + (i < now - 1 ? sprite('i-check', x, 517, 2.2, {o: N}) : ''), {far: 30}) + (i === now - 1 ? coin(x, 484 - 8 * Math.abs(Math.sin(t * 5)), 2.6, t) : ''); }).join('');
    }, beats: [.7],
  },
  quest: {
    draw(k, {number, of, title}, t) {
      const {parchment, N, N3, B, D, T, M, lines, tree, S, H, H2, Y, block, range, along, ease, sprite, pop, px, slide, win, L} = k, n = Math.max(2, total(number, of)), now = Math.min(n, Number(number) || 1), spots = range(n).map(i => [54 + 252 * i / (n - 1), i % 2 ? 372 : 436]), way = spots.flatMap((p, i) => i ? [[(p[0] + spots[i - 1][0]) / 2, spots[i - 1][1]], [(p[0] + spots[i - 1][0]) / 2, p[1]], p] : [p]);
      const goal = now === 1 ? 0 : 1, a = spots[Math.max(0, now - 2)], b = spots[now - 1], hero = along(now === 1 ? [a, b] : way.slice((now - 2) * 3, (now - 1) * 3 + 1), goal * ease(t, .3, .8));
      return parchment() + tree(318, 540, 5) + tree(40, 540, 4) + tree(180, 320, 4) + D(way, B, 7, 1, {dash: [10, 10]}) + spots.map(([x, y], i) => block(x - 19, y - 19, 38, 38, i < now - 1 ? S : i === now - 1 ? Y : N3) + T(x + 1, y + 12, i + 1, 38, i > now - 1 ? L : N, {a: 'middle'})).join('') + sprite('gem', hero[0], hero[1] - 42 - 5 * Math.abs(Math.sin(t * 5)), 3) + slide(t, .5, 0, -70, win(24, 110, 312, 146) + lines(T, 180, k.wrap(title, 56, 270).rows.length > 1 ? 176 : 202, title, 56, Y, {a: 'middle', room: 270, lead: .9}));
    }, beats: [.7],
  },
  arcade: {
    draw(k, {number, of, title}, t) {
      const {night, scan, T, N, Y, S, W, H, stack, lines, range, R, part, g, soft, flash, M, bar} = k, q = part(t, .05, .3), n = total(number, of);
      return night(t * 6) + (q > 0 ? g({at: [180, 250], s: 6 - 5 * soft(q), o: q}, stack(180, 296, number, 190, [N, H, Y], 8, {a: 'middle', fit: 300})) : '') + flash(t, .33, .5) + lines(T, 180, 376, title.toUpperCase(), 26, W, {a: 'middle', room: 310, q: (t - .6) * 3}) + (n ? bar(180 - n * 24, 466, n * 48, 18, n, Math.max(0, Number(number) - 1 + part(t, .8, .4)), S) : '') + scan();
    }, beats: [.7],
  },
  mobile: {
    draw(k, {number, of, title}, t) {
      const {R, S2, S, blend, rays, O, orb, H, T, N, W, Y, Q, X, lines, pop, range, gold, slide, ribbon} = k, n = total(number, of), now = Number(number);
      return rays(180, 240, S2, blend(S2, S, .32), t) + pop(t, .05, 180, 240, orb(180, 240, 96, H) + X(178, 290, number, 140, W, {a: 'middle', e: 8, fit: 160})) + pop(t, .55, 180, 410, lines(X, 180, 408, title, 46, W, {a: 'middle', room: 306})) + range(n).map(i => { const x = 180 + (i - (n - 1) / 2) * 44, y = 116; return pop(t, .3 + i * .1, x, y, i < now ? gold(x, y, 16, Y, 4) : O(x, y, 9, blend(Q, N, .3), {stroke: N, sw: 5, under: true})); }).join('');
    }, beats: [.6],
  },
  world: {
    draw(k, {number, of, title}, t) {
      const {streets, g, R, N, N3, Y, W, S3, T, M, lines, slide, range, ease, part, clip, D, pin} = k, n = total(number, of), now = Number(number), num = String(number).padStart(2, '0');
      return g({at: [180, 320], s: 1.15 + .12 * ease(t, 0, 2.6), turn: 6}, streets()) + R(0, 0, 360, 640, N, 0, .58) + clip(0, 140, 360, 200, slide(t, .05, 0, 190, T(24, 322, num, 230, Y, {fit: 300}))) + slide(t, .55, -200, 0, lines(T, 28, 394, title.toUpperCase(), 62, W, {room: 304, lead: .95})) + range(n).map(i => R(28 + i * 304 / n, 116, 304 / n - 8, 6, N3) + R(28 + i * 304 / n, 116, (304 / n - 8) * (i < now - 1 ? 1 : i === now - 1 ? part(t, .3, .6) : 0), 6, Y)).join('');
    }, beats: [.6],
  },
});
