// What the modern theme's diagrams share. They are drawn with the same shapes, colours and motion as its objects
// (objects.js); this file adds what a chart needs: figures counting up, a line drawing itself, rings, a title.
//
//   Honest   Lengths, heights and angles follow the numbers from the storyboard, from zero. A result a chart can work out
//            (what is left, a share) is worked out here, never typed in. Where a shape only stands for a step, the piece says so.
//   Frame    A full screen is drawn on a sheet 794 px wide that page() sets into the part of the frame no app covers.
import {bar, circle, clamp, clip, counted, dark, land, light, list, main, num, place, plain, poly, rect, screen, snap, soft, span, widthOf, words} from './objects.js';
import {fit, wrap} from './kit.js';
import {blend} from '/library/_shared/palette.js';

const TYPE = {weight: 900, track: 0};

export const LEFT = 86, RIGHT = 880, WIDE = RIGHT - LEFT;
/** A full screen: the ground runs past every edge, the drawing stays clear of the apps' buttons. */
export const page = (t, ground, s) => screen(t, ground, place(41, 40, 0, .92, s));
/** One line rising from under its baseline at `from`. */
export function up(t, from, s, x, y, size, width, fill = light, anchor = 'start') {
  const q = snap(span(t, from, .5)); if (q <= 0) return '';
  return clip(rect(anchor === 'start' ? x - 20 : anchor === 'end' ? x - width - 20 : x - width / 2 - 20, y - size * .84, width + 40, size * 1.06, '#000'), words(s, x, y + (1 - q) * size, size, width, fill, anchor));
}
export function title(t, s, fill = light, size = 112) {
  const str = plain(s).slice(0, 120), long = fit(str || ' ', WIDE, size, TYPE) < size * .75;                      // a long title takes two lines, not tiny letters
  if (!long) return up(t, .3, str, LEFT, 400, size, WIDE, fill);
  const lines = wrap(str, 76, WIDE, TYPE); if (lines.length > 2) lines.splice(1, Infinity, lines.slice(1).join(' '));
  return lines.map((l, i) => up(t, .3 + i * .1, l, LEFT, 400 - (lines.length - 1 - i) * 78, 76, WIDE, fill)).join('');
}
/** A result on a leaning plate that pops in, its middle at x. */
export function tag(x, y, s, size, width, fill, ink, q) {
  if (q <= 0 || !plain(s)) return '';
  const w = widthOf(s, size, width - size * .7) + size * .7;
  return place(x, y, 0, q, bar(-w / 2 - size * .13, -size * .62, w, size * 1.16, fill, .2) + words(s, 0, size * .32, size, width - size * .7, ink, 'middle'));
}
/** Part of a ring from angle a to b (0 is up, clockwise). */
export function arc(cx, cy, r, width, a, b, fill) {
  if (b - a < 1e-3) return '';
  const at = (r, v) => `${(cx + r * Math.sin(v)).toFixed(2)} ${(cy - r * Math.cos(v)).toFixed(2)}`, large = b - a > Math.PI ? 1 : 0, i = r - width, end = Math.min(b, a + 2 * Math.PI - .001);
  return `<path d="M${at(r, a)}A${r} ${r} 0 ${large} 1 ${at(r, end)}L${at(i, end)}A${i} ${i} 0 ${large} 0 ${at(i, a)}Z" fill="${fill}"/>`;
}
/** A column with a slanted top. */
export const column = (x, w, top, base, fill) => poly([[x, top + w * .13], [x + w, top], [x + w, base], [x, base]], fill);
export const person = (x, y, k, fill) => place(x, y, 0, k, circle(0, -62, 40, fill) + `<path d="M-62 78V44a62 62 0 0 1 124 0V78Z" fill="${fill}"/>`);
/** The part of a line through some points that is drawn at q (0..1 of its length). */
export function drawn(points, q) {
  const len = points.slice(1).map((p, i) => Math.hypot(p[0] - points[i][0], p[1] - points[i][1])), out = [points[0]];
  let left = len.reduce((a, b) => a + b, 0) * q;
  for (let i = 0; i < len.length; i++) {
    if (left >= len[i]) { out.push(points[i + 1]); left -= len[i]; continue; }
    const k = len[i] ? left / len[i] : 0; out.push(points[i].map((v, j) => v + (points[i + 1][j] - v) * k)); break;
  }
  return out;
}
export const path = points => 'M' + points.map(p => p.map(v => v.toFixed(1)).join(' ')).join('L');
/** Colours of the parts of a whole, the first part in the main one. */
export const parts = mute => [main, mute, soft, blend(light, dark, .09), blend(light, dark, .32)];

/** The entries of a chart: {label, value, show}. `show` is how the figure is written, when it isn't the plain number. */
export const entries = (value, most) => list(value, most).map(d => ({label: plain(d?.label), value: num(d?.value, 0, 1e12, 0), show: d?.show == null ? null : plain(d.show)}));
/** A number as the storyboard writes numbers: props prefix, suffix and thousands ("," by default). */
export function figure(n, props, digits = 0) {
  const [whole, rest] = Math.abs(n).toFixed(digits).split('.'), sep = plain(props.thousands ?? ',').slice(0, 1), [before, after] = [props.prefix, props.suffix].map(v => plain(v).slice(0, 24));
  return `${n < 0 ? '−' : ''}${before}${whole.replace(/\B(?=(\d{3})+$)/g, sep)}${rest ? (sep === '.' ? ',' : '.') + rest : ''}${after}`;
}
const digits = v => Math.min(2, (String(v).split('.')[1] ?? '').length);
/** An entry's figure on its way up. */
export const shown = (d, props, q = 1) => d.show != null ? counted(d.show, q) : figure(d.value * clamp(q), props, digits(d.value));
export const largest = items => Math.max(1e-9, ...items.map(d => d.value));
export const pop = (t, from, len = .35) => land(span(t, from, len));
export {counted};
