// Two to four things and what comes out of them, each in a panel. A full screen.
// Props: images (one for each thing, then the result), title, items (one word or two each), result. times: each thing, then the result.
// Drawn by the theme Comic, which knows this page too (library/themes/inked/text/pieces/recipe.js).
import {defaults, mount as drawn} from '/library/themes/inked/text/pieces/recipe.js';
import {inManga} from '/library/themes/inked/kit.js';

export const meta = {duration: 4.8, live: true, says: true};
export {defaults};
export const mount = inManga(drawn);
