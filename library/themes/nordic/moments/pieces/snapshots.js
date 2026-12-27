// Three times the picture flashes and a print of that very moment stays at the foot of the shot. For three proofs, three looks, three steps.
// times: when each print is taken. No words: they are the speaker's.
import {WHITE, piece} from '../../draw.js';

export const meta = {duration: 4.4, live: true, opens: true, freeze: [0.6, 1.5, 2.4], says: true};
export const defaults = {};

export const mount = piece(defaults, {
  draw({live, me, at, shadow, frame, R, fade, ease, part, clamp}, _, t, {left}) {
    return live() + fade(clamp((left - .05) / .3), [.6, 1.5, 2.4].map((a, i) => { if (t < a) return ''; const q = ease(t, a + .08, .6), [x, y, w, h] = frame([0, 0, 360, 640], [24 + i * 108, 385, 96, 100], q), b = 4 * q; return shadow(x, y, w, h, .3 * q) + R(x - b, y - b, w + 2 * b, h + 2 * b, WHITE) + at(i, () => me(x, y, w, h, q)) + R(x, y, w, h, WHITE, .8 * (1 - part(t, a, .25))); }).join(''));
  },
  beats: [.6, 1.5, 2.4],
}, {shot: true, stands: 4.4, stops: [.6, 1.5, 2.4]});
