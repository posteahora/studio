// The voice: "you only have to talk", "it cuts the pauses", a podcast, a voice note. No props, no words. times: when it starts.
import {film} from '../../film.js';

export const meta = {duration: 3.2, live: true};
export const defaults = {};

/** How loud the drawing speaks at bar i, second t: 0 to 1. */
const loud = (i, t) => Math.abs(Math.sin(i * 1.7 + t * 6.1) * .55 + Math.sin(i * .63 + t * 3.7) * .45);

export const mount = film(defaults, {
  talk: {
    draw: ({pop, raised, bub, play, R, M, on, hi, ink, V, V3}, p, t) => pop(t, .02, 50, 520, raised(bub(34, 416, 292, 84, V, {t: 'bl', r: 40})) + play(80, 458, 25, hi(V), ink(V, hi(V))) + Array.from({length: 20}, (_, i) => { const h = 8 + 34 * loud(i, 0); return R(120 + i * 8.4, 458 - h / 2, 5, h, 2.5, i / 20 < (t - .3) / 2.2 ? hi(V) : V3); }).join('') + M(306, 490, `0:${String(Math.floor(t * 4) % 60).padStart(2, '0')}`, 12, on(V), {a: 'end'})),
    beats: [.02],
  },
  bolt: {
    draw: ({draw, part, soft, L, D}, p, t) => { const way = 'M' + Array.from({length: 25}, (_, i) => `${i * 15} ${466 + (i % 2 ? -1 : 1) * (6 + 46 * loud(i, t) * Math.sin(i / 24 * 3.14))}`).join('L'), q = soft(part(t, 0, .4)); return draw(way, D, 20, q) + draw(way, L, 10, q); },
    beats: [0],
  },
  ui: {
    draw: ({come, raised, g, R, O, P, on, V, V2, L, WH}, p, t) => { const v = loud(2, t); return come(t, 0, 0, 170, O(180, 466, 58 + 16 * v, V, 'opacity=".28"') + O(180, 466, 50 + 8 * v, V, 'opacity=".45"') + raised(O(180, 472, 48, V2) + O(180, 466, 48, V) + g('translate(180 464) scale(1.35)', R(-8, -20, 16, 27, 8, on(V)) + P('M-15 -4V0a15 15 0 0 0 30 0V-4M0 15V22', 'none', `stroke="${on(V)}" stroke-width="4.5" stroke-linecap="round"`)))
      + [0, 1].map(side => Array.from({length: 7}, (_, i) => { const h = 4 + 20 * loud(i + side * 3, t) * (1 - i / 9); return R(side ? 250 + i * 12 : 104 - i * 12, 466 - h, 7, 2 * h, 3.5, i < 5 ? L : WH); }).join('')).join('')); },
    beats: [0],
  },
  cutout: {
    draw: ({come, G, draw, part, shadow, V, L, WH}, p, t) => { const beat = Math.floor(t * 8) / 8, h = i => 9 + 34 * loud(i, beat) * Math.sin(i / 26 * 3.14), row = side => Array.from({length: 27}, (_, i) => [20 + i * 12.3, side < 0 ? 464 - h(i) : 468 + h(i)]), shape = [...row(-1), ...row(1).reverse()]; return come(t, 0, -380, 0, G(shape, shadow, 'opacity=".25" transform="translate(5 9)"') + G(shape, WH, `stroke="${WH}" stroke-width="14" stroke-linejoin="round"`) + G(shape, V) + draw('M26 466H336', L, 4, part(t, .3, 2.3))); },
    beats: [0],
  },
}, {over: true, lift: 30});
