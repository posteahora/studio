// Two roads from one start: what happens with each. A full screen.
// Props: title, items (two {label, value}), start, unit. times: the first road, the second.
// Drawn by the theme Comic, which knows this page too (library/themes/inked/d3/pieces/two-ways.js).
import {defaults, mount as drawn} from '/library/themes/inked/d3/pieces/two-ways.js';
import {inManga} from '/library/themes/inked/kit.js';

export const meta = {duration: 4.2, live: true, opens: true, says: true};
export {defaults};
export const mount = inManga(drawn);
