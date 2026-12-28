// A choice and what each way leads to; the better one is ringed. A full screen.
// Props: question, items (two {label, value}: the choice and what follows), good (the number of the better one). times: the first way, the second, the ring.
// Drawn by the theme Comic, which knows this page too (library/themes/inked/text/pieces/fork.js).
import {defaults, mount as drawn} from '/library/themes/inked/text/pieces/fork.js';
import {inManga} from '/library/themes/inked/kit.js';

export const meta = {duration: 4.8, live: true, says: true};
export {defaults};
export const mount = inManga(drawn);
