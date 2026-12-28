// Pages of a comic turn one after the other, a picture of the user's on each, the speaker below in a corner. A full screen.
// Props: images (three or four), title, items (a line for each page, may be left out). times: each page.
// Drawn by the theme Comic, which knows this page too (library/themes/inked/moments/pieces/page-turn.js).
import {defaults, mount as drawn} from '/library/themes/inked/moments/pieces/page-turn.js';
import {inManga} from '/library/themes/inked/kit.js';

export const meta = {duration: 4.4, live: true, opens: true, shot: true, person: true, says: true};
export {defaults};
export const mount = inManga(drawn);
