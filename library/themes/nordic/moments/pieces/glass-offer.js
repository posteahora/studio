// Frosted glass rises to the chest and carries an offer: a picture, a price, what it is for. The head stays clear.
// Props: images (one of the user's own), price, note. times: when the price is said.
import {piece} from '../../draw.js';

export const meta = {duration: 4.4, live: true, opens: true, says: true};
export const defaults = {images: [], price: '29 €', note: 'breakfast for two'};

export const mount = piece(defaults, {
  draw({live, frost, fade, rise, up, ups, K, glide, ease, clamp}, {price, note}, t, {left}) {
    const y = 640 - 250 * Math.min(ease(t, .35, .75), glide(clamp((left - .05) / .6)));
    return live() + frost(0, y, 360, 641 - y, {edges: 't'}) + fade(clamp((left - .55) / .25), rise(0, 24, 406, 112, 86, t, 1) + up(152, 446, price, 46, K, t, 1.2, {fit: 186}) + ups(152, 478, note, K, t, 1.4, 'start', {fit: 186}));
  },
  beats: [1.2],
}, {shot: true, stands: 4.4});
