// A reel in a small window beside the head, its views counting up. Props: images (a frame of the reel), views (a number), unit ("k", " mil").
// times: when the figure is said.
import {countUp} from '/library/_shared/counted.js';
import {WHITE, piece} from '../../draw.js';

export const meta = {duration: 4.2, live: true, says: true};
export const defaults = {images: [], views: '48k'};

export const mount = piece(defaults, {
  draw({shadow, clip, ph, R, T, F, night, ease, part}, {views}, t) {
    const high = 140 * ease(t, .1, .6);
    return shadow(258, 88, 86, high) + clip(258, 88, 86, high, ph(0, 258, 88, 86, 140, 1.15) + R(258, 190, 86, 38, night, .55) + T(301, 216, countUp(views, ease(t, .7, 1.6)), 21, WHITE, {a: 'middle', w: 400, fit: 76})) + F('M293 138L315 151L293 164Z', WHITE, part(t, .6, .3));
  },
  beats: [.7],
}, {over: true});
