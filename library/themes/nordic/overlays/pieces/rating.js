// Five stars are drawn and fill up beside the rating. Props: value (up to 5: "4.9"), note (how many reviews). times: when the rating is said.
import {WHITE, piece} from '../../draw.js';

export const meta = {duration: 4.2, live: true, says: true};
export const defaults = {value: '4.9', note: '312 reviews'};

const star = (x, y, r) => `M${Array.from({length: 10}, (_, i) => { const a = -Math.PI / 2 + i * Math.PI / 5, q = i % 2 ? r * .42 : r; return `${(x + q * Math.cos(a)).toFixed(1)} ${(y + q * Math.sin(a)).toFixed(1)}`; }).join('L')}Z`;
export const mount = piece(defaults, {
  draw({shade, F, D, up, ups, clip, ease, part, range, clamp}, {value, note}, t) {
    const amount = clamp(Number(value.replace(',', '.')) || 0, 0, 5);
    return shade() + range(5).map(i => { const x = 42 + i * 34, way = star(x, 452, 14); return clip(x - 14, 436, 28 * clamp(amount - i), 32, F(way, WHITE, part(t, .95 + i * .1, .25))) + D(way, ease(t, .15 + i * .12, .45), WHITE, 1.4); }).join('') + up(224, 468, value, 62, WHITE, t, .9, {fit: 112}) + ups(28, 490, note, WHITE, t, 1.2);
  },
  beats: [.9],
}, {over: true});
