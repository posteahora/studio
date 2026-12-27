// The shot draws back and is on a phone that lies in the user's own picture: "this is how your clients see you".
// Props: images (one of the user's own), words. times: when it draws back, when the words are said.
import {LARGE, WHITE, piece} from '../../draw.js';

export const meta = {duration: 4.4, live: true, opens: true, says: true};
export const defaults = {images: [], words: 'How they see you'};

export const mount = piece(defaults, {
  draw({ph, R, round, G, live, shadow, up, night, fade, bye, stay, mix}, {words}, t, {left}) {
    const q = stay(t, .3, 1.4, left), x = mix(0, 92, q), y = mix(0, 84, q), w = mix(360, 176, q), h = w * 16 / 9, b = 7 * q, r = 20 * q;
    return ph(0, 0, 0, 360, 640, mix(2.2, 1.15, q)) + R(0, 0, 360, 640, night, .28 * q) + (q > 0 ? shadow(x - b, y - b, w + 2 * b, h + 2 * b, .5 * q) : '') + round(x - b, y - b, w + 2 * b, h + 2 * b, r + b, R(0, 0, 360, 640, night)) + round(x, y, w, h, r, G({x, y, s: w / 360}, live())) + fade(bye(left), up(180, 462, words, LARGE * .8, WHITE, t, 1.7, {a: 'middle'}));
  },
  beats: [.5, 1.7],
}, {shot: true, stands: 4.4});
