// Where a thing stands between two ends, as a gauge with a needle. A full screen.
// Props: title, value (0 to 100), items (the names of the three parts), note. times: the needle stops.
// Drawn by the theme Comic, which knows this page too (library/themes/inked/d3/pieces/dial.js).
import {defaults, mount as drawn} from '/library/themes/inked/d3/pieces/dial.js';
import {inManga} from '/library/themes/inked/kit.js';

export const meta = {duration: 4, live: true, opens: true, says: true};
export {defaults};
export const mount = inManga(drawn);
