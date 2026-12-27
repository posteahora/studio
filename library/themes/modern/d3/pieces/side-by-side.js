import {check, dark, fade, land, light, line, list, main, mute, object, place, plain, poly, rect, snap, soft, span, text, words} from '../../objects.js';
import {LEFT, page, title} from '../../charts.js';
import {F, fit, wrap} from '../../kit.js';

// Two offers point by point: a cross on one side, a tick on the other. For selling a service. Props: title, a and b (the
// names, b on the main colour), items (two to five points: a text, or {text, a, b} where a and b say who has it).
// times: when each point is said.
export const meta = {duration: 5, live: true, opens: true};
export const defaults = {title: 'Who to work with?', a: 'Others', b: 'Us', items: ['Answers the same day', 'A fixed price', 'A written guarantee', 'Pay in parts']};
const at = p => Array.from({length: Math.max(1, list(p.items, 5).length)}, (_, i) => .75 + i * .38);

export const mount = object('screen', at, (t, props, m) => {
  const items = list(props.items, 5).map(d => typeof d === 'object' && d ? {text: d.text, a: Boolean(d.a), b: d.b !== false} : {text: d, a: false, b: true}), open = snap(span(t, .45, .5)), step = Math.min(180, 780 / Math.max(1, items.length)), o = {font: F.head, weight: 900, track: 0};
  const lines = s => { const words_ = wrap(plain(s).slice(0, 80), 70, 420, o); return words_.length > 2 ? wrap(plain(s).slice(0, 80), 50, 420, o).slice(0, 3) : words_; };
  const sign = (yes, x, y, k, on) => place(x, y, 0, k, yes ? check(-8, 2, 34, on ? dark : mute, 22) : line('M-30 -30L30 30M30 -30L-30 30', on ? dark : mute, 16));
  const row = (d, i) => {
    const q = snap(span(t, m[i], .4)), k = land(span(t, m[i] + .18, .3)), y = 720 + i * step, set = lines(d.text), size = Math.min(set.length > 2 ? 50 : 70, fit(set, 420, 70, o)); if (q <= 0) return '';
    return fade(q, place((1 - q) * -80, 0, 0, 1, set.map((s, j) => text(s, LEFT, y + (j - (set.length - 1) / 2) * size * .95 + 36, size, dark)).join('')) + rect(LEFT, y + step * .58, 790 * q, 4, soft)) + sign(d.a, 590, y + 14, k, false) + sign(d.b, 780, y + 14, k, true);
  };
  const foot = 720 + (items.length - .42) * step + 30;
  return page(t, light, title(t, props.title, dark, 104) + poly([[680, foot + 20], [880, foot - 6], [880, foot - 6 - open * (foot - 516)], [680, foot + 20 - open * (foot - 516)]], main) + fade(open, words(props.a, 570, 600, 66, 200, mute, 'middle') + words(props.b, 780, 600, 66, 180, dark, 'middle')) + items.map(row).join(''));
});
