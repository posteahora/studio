// The speaker walks past their own works: pictures run by behind them like the levels of a game. For a portfolio, products, past clients.
// Props: images (three to six), title. times: when the title is said.
import {shared} from '../../parts.js';

export const meta = {duration: 4.4, live: true, opens: true, person: true, says: true};
export const defaults = {images: [], title: 'Forty kitchens later'};

export const mount = shared(defaults, {beats: [.6], draw(k, {title}, t, {left}) {
  const {live, person, contour, scene, over, clip, stay, range, shown, pictures, enter, said, fs, bye, W, g} = k, q = stay(t, .1, .6, left), n = Math.max(3, pictures), dx = (t * 74) % (n * 156), h = 640 * (1 - q), s = 1 - .16 * q;
  return live() + clip(0, h, 360, 640 - h, scene(t, {calm: true}) + range(n + 3).map(i => shown(i % n, 20 + (i - 1) * 156 - dx + (i >= 0 ? 156 : 0), 92, 140, 190)).join('')) + (q > .02 ? contour(W, 5 * q, 0, 0, s) : '') + person(0, 0, s) + bye(left, enter(t, .6, said(180, 436, title, fs(25)), {y: 460})) + over();
}}, {shot: true, stands: 4.4});
