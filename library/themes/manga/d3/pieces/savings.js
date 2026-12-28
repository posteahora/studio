// How a sum grows until it reaches a goal. A full screen.
// Props: title, items ({label, value}, three to seven), goal, unit. times: the goal is reached.
// Drawn by the theme Comic, which knows this page too (library/themes/inked/d3/pieces/savings.js).
import {defaults, mount as drawn} from '/library/themes/inked/d3/pieces/savings.js';
import {inManga} from '/library/themes/inked/kit.js';

export const meta = {duration: 4.4, live: true, opens: true, says: true};
export {defaults};
export const mount = inManga(drawn);
