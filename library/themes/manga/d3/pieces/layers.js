// What a sum is made of, as slabs laid on each other. A full screen.
// Props: title, items ({label, value}, two to four), unit. times: each slab.
// Drawn by the theme Comic, which knows this page too (library/themes/inked/d3/pieces/layers.js).
import {defaults, mount as drawn} from '/library/themes/inked/d3/pieces/layers.js';
import {inManga} from '/library/themes/inked/kit.js';

export const meta = {duration: 4.4, live: true, opens: true, says: true};
export {defaults};
export const mount = inManga(drawn);
