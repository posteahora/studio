// Two sides of one thing, one above the other: before and now, theirs and yours. A full screen.
// Props: images (two), first and second {title, value}. The second is the one that wins. times: when each is said.
// Drawn by the theme Comic, which knows this page too (library/themes/inked/text/pieces/versus.js).
import {defaults, mount as drawn} from '/library/themes/inked/text/pieces/versus.js';
import {inManga} from '/library/themes/inked/kit.js';

export const meta = {duration: 4, live: true, says: true};
export {defaults};
export const mount = inManga(drawn);
