import {clamp, dark, fade, io, light, list, main, mix, object, place, poly, span, text, words} from '../../objects.js';
import {arc, page, title} from '../../charts.js';

// Arrows close into a ring, each step starting the next; the one being said is in the main colour with its number inside. For
// a process that feeds itself. Props: title, steps (three or four short words). times: when each step is said.
export const meta = {duration: 4.5, live: true, opens: true};
export const defaults = {title: 'It feeds itself', steps: ['You post', 'They ask', 'They buy', 'They share']};
const at = p => Array.from({length: list(p.steps, 4).length < 4 ? 3 : 4}, (_, i) => .5 + i * .55);
const PLACES = {3: [[752, 640], [470, 1330], [208, 640]], 4: [[752, 640], [752, 1310], [208, 1310], [208, 640]]};

export const mount = object('screen', at, (t, props, m) => {
  const n = m.length, names = list(props.steps, 4), turn = 2 * Math.PI / n, now = clamp(m.filter(v => t >= v).length - 1, 0, n - 1), r = 300, x0 = 480, y0 = 940;
  const arrows = m.map((from, i) => {
    const q = io(span(t, from, .5)), a = i * turn + .1, e = mix(a, a + turn - .3, q), fill = i === now ? main : light; if (q <= 0) return '';
    return arc(x0, y0, r, 72, a, e, fill) + place(x0 + (r - 36) * Math.sin(e), y0 - (r - 36) * Math.cos(e), e * 180 / Math.PI, 1, poly([[-4, -74], [84, 0], [-4, 74]], fill));
  });
  return page(t, dark, title(t, props.title, light, 120) + arrows.join('') + names.map((s, i) => fade(span(t, m[i] ?? 0, .2), words(s, ...PLACES[n][i] ?? [0, 0], 70, n === 3 && i === 1 ? 700 : 250, i === now ? main : light, 'middle'))).join('') + text(now + 1, x0, y0 + 90, 270, main, 'middle'));
});
