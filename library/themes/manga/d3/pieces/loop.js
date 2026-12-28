// Steps that lead back to the first one. A full screen.
// Props: title, items (three to five), label (how often). times: each step.
// Drawn by the theme Comic, which knows this page too (library/themes/inked/d3/pieces/loop.js).
import {defaults, mount as drawn} from '/library/themes/inked/d3/pieces/loop.js';
import {inManga} from '/library/themes/inked/kit.js';

export const meta = {duration: 4.6, live: true, opens: true, says: true};
export {defaults};
export const mount = inManga(drawn);
