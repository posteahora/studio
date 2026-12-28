// The thing that is being talked about, in a small window beside the head, with its price under it.
// Props: images (one of the user's own), price ("2.80 €", or a short name). times: when the thing is said, when its price is.
import {piece} from '../../draw.js';

export const meta = {duration: 4.2, live: true, says: true};
export const defaults = {images: [], price: '2.80 €'};

export const mount = piece(defaults, {
  draw({shadow, clip, ph, R, T, K, N, come, ease}, {price}, t) {
    const high = 128 * ease(t, .1, .7), down = 38 * (1 - come(t, .8, .4));
    return shadow(254, 92, 92, high, .2) + clip(254, 92, 92, high, ph(0, 254, 92, 92, 128, 1.25 - .2 * ease(t, .1, 2.5))) + (price && t > .8 ? clip(254, 220, 92, 38, R(254, 220 - down, 92, 38, N) + T(300, 246 - down, price, 22, K, {a: 'middle', fit: 82})) : '');
  },
  beats: [.1, .8],
}, {over: true});
