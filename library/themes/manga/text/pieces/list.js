// A list said one by one. A full screen.
// Props: title (two to four words), items (two to five, one to four words each). times: when each item is said.
// Drawn by the theme Comic, which knows this page too (library/themes/inked/text/pieces/list.js).
import {defaults, mount as drawn} from '/library/themes/inked/text/pieces/list.js';
import {inManga} from '/library/themes/inked/kit.js';

export const meta = {duration: 4.4, live: true, says: true};
export {defaults};
export const mount = inManga(drawn);
