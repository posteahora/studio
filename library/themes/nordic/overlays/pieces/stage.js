// Three stages on one line and where we are now: the thick part moves on to the second, whose name grows. For a project, a course, a recipe.
// Props: stages (three, one word), at (which one is reached, 1 to 3). times: when the stage is said.
import {HAIR, WHITE, piece} from '../../draw.js';

export const meta = {duration: 4.2, live: true, says: true};
export const defaults = {stages: ['Idea', 'Sketch', 'Work'], at: 2};

export const mount = piece(defaults, {
  draw({shade, R, O, D, T, night, come, ease, part, mix, clamp}, {stages, at}, t) {
    const now = clamp(Math.round(at), 1, 3) - 1, q = ease(t, .9, .7), x = [40, 156, 268], reach = mix(x[0], x[now], q);
    return shade() + R(40, 424, 228 * ease(t, .1, .6), HAIR, WHITE, .5) + R(40, 423.5, reach - 40, 2.6, WHITE) + x.map((v, i) => { const r = 7 * come(t, .2 + i * .12, .3); return O(v, 425, r, reach >= v - 1 && (i || now || q > .9 || true) && v <= reach + 1 ? WHITE : night) + D(`M${v + r} 425a${r} ${r} 0 1 1 0 -.1`, r > 0 ? 1 : 0); }).join('')
      + stages.map((s, i) => { const on = i === now ? q : 0, an = i === 0 ? 'start' : i === 2 ? 'end' : 'middle'; return T([28, 156, 280][i], mix(460, 468, on), s, mix(21, 34, on), WHITE, {a: an, w: mix(400, 300, on), o: part(t, .3 + i * .12, .3) * mix(1, i === now ? 1 : .8, q), fit: on ? (i === 1 ? 100 : 100) : 72}); }).join('');
  },
  beats: [.9],
}, {over: true});
