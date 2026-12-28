// Days of a month crossed off one by one. A full screen.
// Props: title, value (how many are done), of (28 to 31), label. times: the figure.
// Drawn by the theme Comic, which knows this page too (library/themes/inked/d3/pieces/calendar.js).
import {defaults, mount as drawn} from '/library/themes/inked/d3/pieces/calendar.js';
import {inManga} from '/library/themes/inked/kit.js';

export const meta = {duration: 4.2, live: true, opens: true, says: true};
export {defaults};
export const mount = inManga(drawn);
