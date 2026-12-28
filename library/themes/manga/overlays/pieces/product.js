// The thing you sell: its picture, name and price. Under the face.
// Props: images (one), name, price, kind (a word, may be left out).
// Drawn by the theme Comic, which knows this page too (library/themes/inked/overlays/pieces/product.js).
import {defaults, mount as drawn} from '/library/themes/inked/overlays/pieces/product.js';
import {inManga} from '/library/themes/inked/kit.js';

export const meta = {duration: 3.4, live: true, over: true};
export {defaults};
export const mount = inManga(drawn);
