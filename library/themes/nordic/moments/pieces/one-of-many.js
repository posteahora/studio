// The shot draws back: it is one of a wall of pictures, and it is the one that keeps its light. For "among all the others", a choice, a portfolio.
// Props: images (six or more of the user's own). times: when it draws back, when the others fade.
import {piece} from '../../draw.js';

export const meta = {duration: 4.4, live: true, opens: true, says: true};
export const defaults = {images: []};

export const mount = piece(defaults, {
  draw({paper, ph, G, live, D, K, range, stay, ease, mix}, _, t, {left}) {
    const q = stay(t, .2, 1.1, left), dim = ease(t, 2, .6), z = mix(1, .322, q);
    return paper() + G({at: [180, 320], s: z}, G({o: 1 - .72 * dim}, range(15).filter(i => i !== 7).map((i, n) => ph(n * 5 + Math.floor(n / 5), (i % 5 - 2) * 384, (Math.floor(i / 5) - 1) * 664, 360, 640)).join('')) + live() + (dim > 0 && q > .3 ? D('M-14 -14H374V654H-14Z', dim, K, 6) : ''));
  },
  beats: [.6, 2],
}, {shot: true, stands: 4.4});
