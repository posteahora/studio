// How many times more one thing gives than another: one block against a tower of them. A full screen.
// Props: title, value (two to eight), items (two {label}). times: the first, the second.
// Drawn by the theme Comic, which knows this page too (library/themes/inked/d3/pieces/times-more.js).
import {defaults, mount as drawn} from '/library/themes/inked/d3/pieces/times-more.js';
import {inManga} from '/library/themes/inked/kit.js';

export const meta = {duration: 4.2, live: true, opens: true, says: true};
export {defaults};
export const mount = inManga(drawn);
