// What clients give: stars and how many of them, over the head.
// Props: value, of, label.
// Drawn by the theme Comic, which knows this page too (library/themes/inked/overlays/pieces/rating.js).
import {defaults, mount as drawn} from '/library/themes/inked/overlays/pieces/rating.js';
import {inManga} from '/library/themes/inked/kit.js';

export const meta = {duration: 3.2, live: true, over: true, person: true};
export {defaults};
export const mount = inManga(drawn);
