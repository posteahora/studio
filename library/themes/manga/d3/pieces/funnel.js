// How many are left at each step: slanted slabs that grow shorter. A full screen.
// Props: title, items ({label, value}, three or four). times: each step.
// Drawn by the theme Comic, which knows this page too (library/themes/inked/d3/pieces/funnel.js).
import {defaults, mount as drawn} from '/library/themes/inked/d3/pieces/funnel.js';
import {inManga} from '/library/themes/inked/kit.js';

export const meta = {duration: 4.4, live: true, opens: true, says: true};
export {defaults};
export const mount = inManga(drawn);
