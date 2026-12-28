// The thing you sell: its picture, name and price. Under the face.
// Props: images (one), name, price, kind (a word, may be left out).
import {product} from '/library/_shared/calm/overlays.js';
import {make} from '../../kit.js';

export const meta = {duration: 3.4, over: true, live: true};
export const {defaults} = product;
export const mount = make(product);
