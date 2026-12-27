// A square that grows to its new size, true to the figures, with the old size left as a line. For floor space, a plot, a portion.
// Props: title, images (one of the user's own), before, after (plain figures), unit ("m²"), note. times: when the new size is said.
import {amountOf, countUp} from '../../charts.js';
import {piece} from '../../draw.js';

export const meta = {duration: 4.2, opens: true, says: true};
export const defaults = {title: 'The same flat', images: [], before: '45', after: '57', unit: 'm²', note: '12 m² more, no wall down'};

export const mount = piece(defaults, {
  draw({paper, ups, clip, ph, D, T, K, W, ease, part, mix}, {title, before, after, unit, note}, t) {
    const [a, b] = [before, after].map(v => Math.max(1e-9, amountOf(v))), z = 312 / Math.sqrt(Math.max(a, b)), q = ease(t, 1.1, 1), now = mix(a, b, q), w = Math.sqrt(now) * z, old = Math.sqrt(a) * z;
    return paper() + ups(24, 112, title, K, t, .1) + clip(24, 136, w, w, ph(0, 24, 136, 312, 312, 1, .38)) + (q > 0 ? D(`M24 136h${old}v${old}h${-old}Z`, 1, b > a ? W : K) : '') + T(40, 212, `${countUp(after, now / b)} ${unit}`, 64, W, {o: part(t, .3, .4), fit: Math.max(40, w - 32)}) + ups(24, 478, note, K, t, 2);
  },
  beats: [1.1],
});
