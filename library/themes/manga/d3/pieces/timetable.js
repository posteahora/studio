// What is done in which week: bars on a grid. A full screen.
// Props: title, items ({label, from, to}, two to five), columns (their names). times: each bar.
// Drawn by the theme Comic, which knows this page too (library/themes/inked/d3/pieces/timetable.js).
import {defaults, mount as drawn} from '/library/themes/inked/d3/pieces/timetable.js';
import {inManga} from '/library/themes/inked/kit.js';

export const meta = {duration: 4.4, live: true, opens: true, says: true};
export {defaults};
export const mount = inManga(drawn);
