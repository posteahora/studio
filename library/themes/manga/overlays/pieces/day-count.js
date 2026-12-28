// Which day of how many, over the head.
// Props: label, value, of, note.
// Drawn by the theme Comic, which knows this page too (library/themes/inked/overlays/pieces/day-count.js).
import {defaults, mount as drawn} from '/library/themes/inked/overlays/pieces/day-count.js';
import {inManga} from '/library/themes/inked/kit.js';

export const meta = {duration: 3, live: true, over: true, person: true};
export {defaults};
export const mount = inManga(drawn);
