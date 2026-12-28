// Where people leave: a line that falls. A full screen.
// Props: title, items ({label, value}, three to six), unit. times: the deepest fall.
// Drawn by the theme Comic, which knows this page too (library/themes/inked/d3/pieces/who-stays.js).
import {defaults, mount as drawn} from '/library/themes/inked/d3/pieces/who-stays.js';
import {inManga} from '/library/themes/inked/kit.js';

export const meta = {duration: 4.2, live: true, opens: true, says: true};
export {defaults};
export const mount = inManga(drawn);
