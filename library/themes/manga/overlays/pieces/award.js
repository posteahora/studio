// Something reached, as a badge over the head.
// Props: title (one to three words), label (a word), sign.
// Drawn by the theme Comic, which knows this page too (library/themes/inked/overlays/pieces/award.js).
import {defaults, mount as drawn} from '/library/themes/inked/overlays/pieces/award.js';
import {inManga} from '/library/themes/inked/kit.js';

export const meta = {duration: 3, live: true, over: true, person: true};
export {defaults};
export const mount = inManga(drawn);
