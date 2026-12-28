// What a thing costs, line by line, and the sum. A full screen.
// Props: title, items ({label, value}, two to five), unit, total (the word for the sum). times: each line, then the sum.
// Drawn by the theme Comic, which knows this page too (library/themes/inked/d3/pieces/bill.js).
import {defaults, mount as drawn} from '/library/themes/inked/d3/pieces/bill.js';
import {inManga} from '/library/themes/inked/kit.js';

export const meta = {duration: 4.6, live: true, opens: true, says: true};
export {defaults};
export const mount = inManga(drawn);
