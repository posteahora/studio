// The speaker in a panel and the list growing below, line by line. A full screen.
// Props: items (two to four, two to four words each). times: each line.
// Drawn by the theme Comic, which knows this page too (library/themes/inked/moments/pieces/checklist.js).
import {defaults, mount as drawn} from '/library/themes/inked/moments/pieces/checklist.js';
import {inManga} from '/library/themes/inked/kit.js';

export const meta = {duration: 4.2, live: true, opens: true, shot: true, person: true, says: true};
export {defaults};
export const mount = inManga(drawn);
