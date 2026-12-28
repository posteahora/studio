// Two or three offers side by side with their price; one is recommended. A full screen.
// Props: title, items ({label, price, value}: value is how many of `of` things are in it), of, best. times: each offer, then the best.
// Drawn by the theme Comic, which knows this page too (library/themes/inked/d3/pieces/plans.js).
import {defaults, mount as drawn} from '/library/themes/inked/d3/pieces/plans.js';
import {inManga} from '/library/themes/inked/kit.js';

export const meta = {duration: 4.6, live: true, opens: true, says: true};
export {defaults};
export const mount = inManga(drawn);
