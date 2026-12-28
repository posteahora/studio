// Three or four goods with their prices; the best one is marked. A full screen.
// Props: images (one for each), title, items ({label, value}), best (its number, 0 for none). times: each of them, then the best.
// Drawn by the theme Comic, which knows this page too (library/themes/inked/text/pieces/showcase.js).
import {defaults, mount as drawn} from '/library/themes/inked/text/pieces/showcase.js';
import {inManga} from '/library/themes/inked/kit.js';

export const meta = {duration: 4.6, live: true, says: true};
export {defaults};
export const mount = inManga(drawn);
