// The main thought, as large as the frame allows. A full screen.
// Props: text (three to seven words), accent (a word or two of it that take the colour). times: when the thought starts.
import {piece} from '../../kit.js';

export const meta = {duration: 3.4, live: true, says: true};
export const defaults = {text: 'Start before you are ready', accent: 'ready'};
/** Rows of a thought with the accent marked in them. */
const rowsOf = (k, text, accent, size, room, most) => { const {rows, size: z} = k.wrap(text, size, room, most), key = String(accent ?? '').toLowerCase(); let n = 0; return {z, rows: rows.map(row => row.split(' ').map(s => ({s, i: n++, on: key !== '' && key.split(/\s+/).some(a => a && s.toLowerCase().replace(/[^\p{L}\p{N}]/gu, '') === a.replace(/[^\p{L}\p{N}]/gu, ''))})))}; };
/** Every word with its left edge, the row starting at x or standing round it. */
const laid = (k, row, z, x, middle) => { const gap = k.wide(' ', z), w = row.map(e => k.wide(e.s, z)), all = w.reduce((a, b) => a + b, 0) + gap * (row.length - 1); let at = middle ? x - all / 2 : x; return row.map((e, i) => { const out = {...e, x: at, w: w[i]}; at += w[i] + gap; return out; }); };

export const mount = piece(defaults, {
  platformer: {
    draw(k, {text, accent}, t) {
      const {sky, ground, hill, X, W, N, Y, hop, block, T, coin, R, range} = k, {z, rows} = rowsOf(k, text, accent, 40, 300, 5), lead = z * 1.75, top = 320 - (rows.length - 1) * lead / 2, run = -40 + t * 130;
      return sky(t) + hill(300, 600, 300) + ground(568) + rows.map((row, r) => laid(k, row, z, 30).map(e => hop(t, .1 + e.i * .13, e.on ? block(e.x - 8, top + r * lead - z * 1.25, e.w + 16, z * 1.62, Y) + T(e.x, top + r * lead, e.s, z, N, {fit: 320}) : X(e.x, top + r * lead, e.s, z, W, {fit: 320}))).join('')).join('') + range(4).map(i => run > 60 + i * 80 ? '' : coin(60 + i * 80, 540, 2.8, t + i * .1)).join('');
    }, beats: [.1],
  },
  quest: {
    draw(k, {text, accent}, t) {
      const {N, N2, N3, R, T, W, Y, win, px, blink, slide, sprite, rays, range, pop} = k, {z, rows} = rowsOf(k, text, accent, 74, 272, 4), lead = z * .94, h = rows.length * lead + 64, y = 300 - h / 2; let left = Math.floor((t - .3) * 26);
      return rays(180, 300, N, N2, t) + slide(t, 0, 0, 60, win(20, y, 320, h)) + rows.map((row, r) => laid(k, row, z, 46).map(e => { const s = [...e.s].slice(0, Math.max(0, left)).join(''); left -= [...e.s].length + 1; return T(e.x, y + 28 + z * .74 + r * lead, s, z, e.on ? Y : W, {fit: 300, of: e.s}); }).join('')).join('') + (left > 0 && blink(t) ? px(['xxxxx', '.xxx.', '..x..'], 296, y + h - 32, 4, {x: Y}) : '') + pop(t, .15, 48, y - 26, sprite('scroll', 48, y - 26, 4));
    }, beats: [.3],
  },
  arcade: {
    draw(k, {text, accent}, t) {
      const {night, scan, stack, S, Y, H, W, N, flash, g, shake} = k, {z, rows} = rowsOf(k, text.toUpperCase(), accent, 46, 308, 5), lead = z * 1.66, top = 300 - (rows.length - 1) * lead / 2;
      return night(t * 3) + rows.map((row, r) => { const a = .08 + r * .2, q = k.part(t, a, .24), on = row.some(e => e.on); return q <= 0 ? '' : g({at: [180, top + r * lead - z / 2], s: 4 - 3 * k.soft(q), o: Math.min(1, q * 2), x: shake(t, a + .2, 4)}, laid(k, row, z, 180, true).map(e => stack(e.x, top + r * lead, e.s, z, e.on ? [N, H, Y] : [N, S, W], 4, {fit: 340})).join('')); }).join('') + scan() + flash(t, .08 + rows.length * .2, .35);
    }, beats: [.1],
  },
  mobile: {
    draw(k, {text, accent}, t) {
      const {R, H, O, blend, W, Y, X, pop, gold, N, G} = k, back = blend(H, W, .16), {z, rows} = rowsOf(k, text, accent, 78, 304, 4), lead = z * 1.02, top = 310 - (rows.length - 1) * lead / 2 + z * .3;
      return R(0, 0, 360, 640, H) + O(320, 120, 110, back) + O(20, 520, 120, back) + O(250, 600, 50, back) + rows.map((row, r) => laid(k, row, z, 180, true).map(e => pop(t, .08 + e.i * .12, e.x + e.w / 2, top + r * lead - z * .35, k.g({at: [e.x + e.w / 2, top + r * lead], turn: e.on ? -3 : 0}, X(e.x, top + r * lead, e.s, z, e.on ? Y : W, {fit: 340, e: 7})))).join('')).join('') + pop(t, .9, 296, top - z - 26, gold(296, top - z - 26, 22)) + pop(t, 1, 62, top + (rows.length - 1) * lead + 56, gold(62, top + (rows.length - 1) * lead + 56, 16));
    }, beats: [.1],
  },
  world: {
    draw(k, {text, accent}, t) {
      const {streets, g, R, N, Y, W, T, on, slide, ease, clip, part} = k, {z, rows} = rowsOf(k, text.toUpperCase(), accent, 118, 300, 4), lead = z * .92, top = 318 - (rows.length - 1) * lead / 2 + z * .3, h = rows.length * lead + 56;
      return g({at: [180, 320], s: 1.5 - .1 * part(t, 0, 4), turn: -10}, streets({water: false})) + R(0, 0, 360, 640, N, 0, .55) + R(28, top - z * .8 - 24, 72 * ease(t, .05, .3), 7, Y) + rows.map((row, r) => { const q = k.soft(part(t, .1 + r * .13, .4)), y = top + r * lead; return clip(0, y - z * .86, 360, z * 1.02, g({y: z * 1.1 * (1 - q)}, laid(k, row, z, 28).map(e => (e.on ? R(e.x - 6, y - z * .78, e.w + 12, z * .86, Y) : '') + T(e.x, y, e.s, z, e.on ? on(Y) : W, {fit: 330})).join(''))); }).join('');
    }, beats: [.1],
  },
});
