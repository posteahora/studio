// Two to four stops of a day or a trip on a drawn path. A full screen.
// Props: images (one for each stop), title, items ({label, value}: the stop and its time). times: each stop.
// Drawn by the theme Comic, which knows this page too (library/themes/inked/text/pieces/route.js).
import {defaults, mount as drawn} from '/library/themes/inked/text/pieces/route.js';
import {inManga} from '/library/themes/inked/kit.js';

export const meta = {duration: 4.8, live: true, says: true};
export {defaults};
export const mount = inManga(drawn);
