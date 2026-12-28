// One figure as large as the frame, the way a game shows a reward. A full screen.
// Props: value ("+38", "12 %"), label (one or two words), note (a few words). times: when the figure is said.
import {countUp, piece} from '../../kit.js';

export const meta = {duration: 3.6, live: true, says: true};
export const defaults = {value: '+38', label: 'clients', note: 'in 30 days'};
const counted = (value, k, t, a, d) => countUp(value, k.soft(k.part(t, a, d)));

export const mount = piece(defaults, {
  platformer: {
    draw(k, {value, label, note}, t) {
      const {sky, ground, built, tileWide, X, W, Y, coin, hop, slide, range, part, shake, g, plus} = k, u = Math.min(32, 256 / tileWide(value, 1));
      return g({y: shake(t, 1.15, 4)}, sky(t) + ground(568) + built(value, 180, 190 + (36 - u) * 2.5, u, part(t, .2, 1.05))) + slide(t, 1.15, 0, 30, X(180, 426, label, 27, W, {a: 'middle', fit: 300})) + slide(t, 1.35, 0, 24, X(180, 466, note, 15, Y, {a: 'middle', e: 4, fit: 300}))
        + range(6).map(i => hop(t, 1.3 + i * .09, coin(52 + i * 51, 526 - (Math.sin(t * 5 + i) > .6 ? 8 : 0), 3, t + i * .12), {far: 80})).join('') + plus(t, 1.35, 60, 180) + plus(t, 1.6, 300, 180);
    },
    beats: [.9],
  },
  quest: {
    draw(k, {value, label, note}, t) {
      const {rays, N, N2, sprite, X, T, M, Y, W, S3, win, hop, slide, confetti, part, ease, shake, g, star, land} = k, open = ease(t, .55, .4), up = land(part(t, .75, .55));
      return rays(180, 380, N, N2, t) + g({x: shake(t, .35, 7) + shake(t, .1, 5)}, sprite('box', 180, 430, 11)) + (up > 0 ? g({at: [180, 380], s: Math.max(.01, up), y: -160 * up}, X(180, 420, counted(value, k, t, .75, .9), 170, Y, {a: 'middle', fit: 316, e: 7})) : '') + g({x: shake(t, .35, 7) + shake(t, .1, 5), y: -58 * open}, sprite('lid', 180, 360, 11))
        + slide(t, 1.25, 0, 30, win(30, 296, 300, 92) + M(180, 338, label, 40, W, {a: 'middle', fit: 262}) + M(180, 370, note, 25, S3, {a: 'middle', fit: 262})) + confetti(t, .7, 180, 360, 30) + [[64, 150], [296, 150]].map(([x, y], i) => k.pop(t, 1.4 + i * .12, x, y, star(x, y, 4))).join('');
    },
    beats: [.9],
  },
  arcade: {
    draw(k, {value, label, note}, t) {
      const {night, scan, T, M, W, Y, H, S, N, N2, N3, R, range, part, blink, clip, hash} = k, all = [...String(value).toUpperCase()].slice(0, 6), n = Math.max(3, all.length), pad = [...Array(n - all.length).fill('0'), ...all], w = Math.min(100, 316 / n - 6), left = 180 - (n * (w + 6) - 6) / 2, z = Math.min(84, w * .9);
      return night(t) + (blink(t, 1.6) || t > 2 ? T(180, 146, 'HI-SCORE', 20, H, {a: 'middle'}) : '')
        + pad.map((ch, i) => { const x = left + i * (w + 6), stop = .55 + (i + 1) * .22, q = part(t, stop - .2, .2), roll = (t * 14 + hash(i) * 10) % 10, y = 296 + z * .02, dim = i < n - all.length; return R(x, 184, w, 152, N2) + clip(x, 184, w, 152, t >= stop ? T(x + w / 2 + 1, y, ch, z, dim ? N3 : Y, {a: 'middle', fit: w}) : range(3).map(j => T(x + w / 2 + 1, y - 110 + ((roll % 1) + j) * 110, Math.floor(10 - roll + j + 10) % 10, z, N3, {a: 'middle', fit: w})).join('')) + R(x, 258, w, 4, N) + (t >= stop && t < stop + .12 ? R(x, 184, w, 152, W, 0, .5) : ''); }).join('')
        + (t > 1.3 ? T(180, 398, label.toUpperCase(), 28, W, {a: 'middle', fit: 312}) : '') + (t > 1.6 ? M(180, 436, note, 16, S, {a: 'middle'}) : '') + (t > 1.9 && blink(t) ? M(180, 484, '1UP', 14, H, {a: 'middle'}) : '') + scan();
    },
    beats: [1],
  },
  mobile: {
    draw(k, {value, label, note}, t) {
      const {rays, N, N2, O, Y, Y2, S, W, L, X, M, ribbon, gold, pop, g, land, part, oval, clip, confetti, T} = k, warm = k.H, q = land(part(t, .1, .5)), shine = part(t, 1.2, .8);
      return rays(180, 250, N, N2, t) + (q > 0 ? g({at: [180, 262], s: Math.max(.01, q)}, O(180, 262, 122, Y2, {stroke: N, sw: 8}) + O(180, 253, 118, Y) + O(180, 253, 97, warm) + oval(180, 190, 66, 22, W, .28) + k.round(180, 253, 97, g({x: -240 + 480 * shine, turn: 20, at: [180, 253]}, k.R(160, 120, 34, 270, W, 0, .35)))) : '')
        + pop(t, .4, 180, 262, X(174, 292, counted(value, k, t, .45, .9), 98, W, {a: 'middle', fit: 190, e: 7})) + k.slide(t, 1, 0, 60, ribbon(66, 350, 228, 54, S, label, 33)) + k.slide(t, 1.25, 0, 20, M(180, 452, note, 28, L, {a: 'middle', fit: 300}))
        + [[72, 136, 25], [180, 116, 32], [288, 136, 25]].map(([x, y, r], i) => pop(t, 1.15 + i * .13, x, y, gold(x, y, r))).join('') + confetti(t, 1.2, 180, 330, 30);
    },
    beats: [.6],
  },
  world: {
    draw(k, {value, label, note}, t) {
      const {streets, g, N, R, T, M, X, Y, W, S3, band, ease, pop, slide, part, range, O, D} = k, q = ease(t, .15, .45), line = part(t, 1, .8);
      return g({at: [180, 320], s: 1.25 - .05 * part(t, 0, 4), turn: -8}, streets({water: false})) + R(0, 0, 360, 640, N, 0, .45) + band(190, 236, q, T(180, 330, counted(value, k, t, .4, .9), 168, W, {a: 'middle', fit: 316}) + slide(t, .8, 0, 30, T(180, 380, label.toUpperCase(), 46, Y, {a: 'middle', fit: 316})) + slide(t, 1, 0, 20, M(180, 410, note, 20, S3, {a: 'middle', fit: 316})))
        + pop(t, .5, 180, 130, k.pin(180, 158, 1.6)) + range(3).map(i => { const c = part((t + i * .5) % 1.5, 0, 1.5); return t > .7 ? O(180, 160, 12 + 60 * c, null, {stroke: Y, sw: 2.5, o: .7 * (1 - c)}) : ''; }).join('');
    },
    beats: [.6],
  },
});
