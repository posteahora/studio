// The old way and the new one as two widths, true to the figures. Props: title, values (two, as they are said: "3 h", "10 min"), amounts (the same two
// in one unit: "180", "10"), names (what each is), images (one of the user's own). times: when each is said.
import {amountOf} from '../../charts.js';
import {piece} from '../../draw.js';

export const meta = {duration: 4.2, opens: true, says: true};
export const defaults = {title: 'To edit one video', values: ['3 h', '10 min'], amounts: ['180', '10'], names: ['by hand', 'with the template'], images: []};

export const mount = piece(defaults, {
  draw({paper, ups, up, clip, ph, R, T, S, K, M, on, W, ease}, {title, values, amounts, names}, t) {
    const [a, b] = amounts.map(v => Math.max(0, amountOf(v))), most = Math.max(a, b, 1e-9), one = 260 * a / most, two = Math.max(2, 260 * b / most), inside = two > 160, x = inside ? 40 : 24 + two + 14, ink = inside ? on(M) : K, room = inside ? two - 30 : 284 - x;
    const old = c => T(40, 194, values[0], 56, c, {fit: 230}) + S(40, 222, names[0], c, 'start', 1, {fit: 230});
    return paper() + ups(24, 112, title, K, t, .1) + (one > 150 ? clip(24, 134, one * ease(t, .3, 1), 136, ph(0, 24, 134, 260, 136, 1, .5) + old(W)) : clip(24, 134, one * ease(t, .3, 1), 136, ph(0, 24, 134, 260, 136)) + up(24 + one + 14, 194, values[0], 56, K, t, .5) + ups(24 + one + 14, 222, names[0], K, t, .7)) + R(24, 290, two * ease(t, 1.5, .5), 136, M) + up(x, 350, values[1], 56, ink, t, 1.7, {fit: room}) + ups(x, 378, names[1], ink, t, 1.9, 'start', {fit: room});
  },
  beats: [.3, 1.7],
});
