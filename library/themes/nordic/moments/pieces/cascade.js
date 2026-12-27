// The speaker's window repeats itself back into the depth, moment behind moment: every day, every week, again and again.
// Props: words, note. times: when it is said.
import {LARGE, piece} from '../../draw.js';

export const meta = {duration: 4.4, live: true, opens: true, stills: [0, 0.15, 0.3, 0.45, 0.6], says: true};
export const defaults = {words: 'Every day', note: 'at the same hour'};

export const mount = piece(defaults, {
  draw({paper, me, at, shadow, R, N, K, up, ups, fade, bye, range, stay, come, mix}, {words, note}, t, {left}) {
    const q = stay(t, .1, .9, left);
    return paper() + range(6).map(j => { const i = 5 - j, o = come(t, .55 + i * .13, .7), x = mix(0, 28 + i * 31 * o, q), y = mix(0, 266 - i * 36 * o, q), w = mix(360, 148, q), h = mix(640, 152, q), show = () => me(x, y, w, h, q); return i && q < .4 ? '' : (q > .3 ? shadow(x, y, w, h, .13 * q) : '') + (i ? at(5 - i, show) + R(x, y, w, h, N, .1 * i * o) : show()); }).join('') + fade(bye(left), up(28, 460, words, LARGE, K, t, 1.5) + ups(29, 487, note, K, t, 1.7));
  },
  beats: [1.5],
}, {shot: true, stands: 4.4, stills: [0, .15, .3, .45, .6]});
