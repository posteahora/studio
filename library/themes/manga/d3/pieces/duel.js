// Two figures as two balloons, each as large as its value. A full screen.
// Props: title, items (two {label, value}), unit, best. times: the first and the second.
// Drawn by the theme Comic, which knows this page too (library/themes/inked/d3/pieces/duel.js).
import {defaults, mount as drawn} from '/library/themes/inked/d3/pieces/duel.js';
import {inManga} from '/library/themes/inked/kit.js';

export const meta = {duration: 4, live: true, opens: true, says: true};
export {defaults};
export const mount = inManga(drawn);
