// A figure that grows from month to month: columns of the look, the last one shouts. A full screen.
// Props: title, items ({label, value}, three to six), unit. times: the last one.
// Drawn by the theme Comic, which knows this page too (library/themes/inked/d3/pieces/climb.js).
import {defaults, mount as drawn} from '/library/themes/inked/d3/pieces/climb.js';
import {inManga} from '/library/themes/inked/kit.js';

export const meta = {duration: 4.2, live: true, opens: true, says: true};
export {defaults};
export const mount = inManga(drawn);
