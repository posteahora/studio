// Shares or sums side by side as bars; the best one is the strong colour. A full screen.
// Props: title, items ({label, value}, two to five), unit, best (its number). times: the best one.
// Drawn by the theme Comic, which knows this page too (library/themes/inked/d3/pieces/towers.js).
import {defaults, mount as drawn} from '/library/themes/inked/d3/pieces/towers.js';
import {inManga} from '/library/themes/inked/kit.js';

export const meta = {duration: 4.2, live: true, opens: true, says: true};
export {defaults};
export const mount = inManga(drawn);
