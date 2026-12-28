// A piece of advice in the box of the narrator. Under the face.
// Props: title (a word), text (four to eight words).
// Drawn by the theme Comic, which knows this page too (library/themes/inked/overlays/pieces/tip.js).
import {defaults, mount as drawn} from '/library/themes/inked/overlays/pieces/tip.js';
import {inManga} from '/library/themes/inked/kit.js';

export const meta = {duration: 3.6, live: true, over: true};
export {defaults};
export const mount = inManga(drawn);
