// Which step this is and what it is, over the head.
// Props: number, of, text (two to four words).
// Drawn by the theme Comic, which knows this page too (library/themes/inked/overlays/pieces/next-step.js).
import {defaults, mount as drawn} from '/library/themes/inked/overlays/pieces/next-step.js';
import {inManga} from '/library/themes/inked/kit.js';

export const meta = {duration: 3, live: true, over: true, person: true};
export {defaults};
export const mount = inManga(drawn);
