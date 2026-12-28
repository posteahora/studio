// A code to type in and what it gives. Under the face.
// Props: value, code, note. times: the code.
// Drawn by the theme Comic, which knows this page too (library/themes/inked/overlays/pieces/promo-code.js).
import {defaults, mount as drawn} from '/library/themes/inked/overlays/pieces/promo-code.js';
import {inManga} from '/library/themes/inked/kit.js';

export const meta = {duration: 3.4, live: true, over: true, says: true};
export {defaults};
export const mount = inManga(drawn);
