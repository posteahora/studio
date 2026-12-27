// The picture runs back along a ruler to where it began, then goes on. For "let us go back", "from the beginning", a mistake put right.
// Props: words (one or two), from, to (the seconds the counter shows). times: when we go back.
import {HAIR, WHITE, piece} from '../../draw.js';

export const meta = {duration: 4.4, live: true, opens: true, stills: [0, 0.2, 0.4, 0.6, 0.8], says: true};
export const defaults = {words: 'Back to the start', from: 42, to: 8};

export const mount = piece(defaults, {
  draw({live, at, clip, R, G, T, ups, shade, fade, bye, range, ease, mix, clamp}, {words, from, to}, t, {t: now, left}) {
    const q = ease(t, .9, 1.5), v = Math.sin(Math.PI * clamp((t - .9) / 1.5)), s = mix(from, to, q), back = v > .05 && q < .97, still = () => at(4 - Math.min(4, Math.floor(q * 5)), () => live());
    const bands = back ? [[70, 16], [168, 9], [300, 22], [402, 8], [520, 18]].map(([y, h], i) => { const row = (y + now * (180 + i * 37)) % 640; return clip(0, row, 360, h, G({x: (i % 2 ? 1 : -1) * 16 * v}, still())) + R(0, row, 360, 1, WHITE, .5 * v); }).join('') : '';
    return (back ? still() + bands : live()) + fade(bye(left), shade() + clip(24, 430, 312, 34, range(120).map(j => { const i = Math.round(s) + j - 60, x = 180 + (i - s) * 9; return x < 20 || x > 340 ? '' : R(x, i % 5 ? 448 : 438, 1.4, i % 5 ? 12 : 22, WHITE, i % 5 ? .6 : 1); }).join('')) + R(180, 424, 2, 44, WHITE)
      + ups(24, 414, words, WHITE, t, .7, 'start', {fit: 210}) + T(336, 414, `${Math.floor(Math.max(0, s) / 60)}:${String(Math.round(Math.max(0, s)) % 60).padStart(2, '0')}`, 34, WHITE, {a: 'end', fit: 90}));
  },
  beats: [.9],
}, {shot: true, stands: 4.4, stills: [0, .2, .4, .6, .8]});
