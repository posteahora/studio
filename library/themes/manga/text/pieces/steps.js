// Two to four steps, each a panel with a picture of the user's own. A full screen.
// Props: images (one for each step), items (one to three words each). times: when each step is said.
// Drawn by the theme Comic, which knows this page too (library/themes/inked/text/pieces/steps.js).
import {defaults, mount as drawn} from '/library/themes/inked/text/pieces/steps.js';
import {inManga} from '/library/themes/inked/kit.js';

export const meta = {duration: 4.2, live: true, says: true};
export {defaults};
export const mount = inManga(drawn);
