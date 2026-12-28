// Two or three short things that are true, ticked one by one. Under the face.
// Props: items (one to three words each). times: each of them.
// Drawn by the theme Comic, which knows this page too (library/themes/inked/overlays/pieces/checks.js).
import {defaults, mount as drawn} from '/library/themes/inked/overlays/pieces/checks.js';
import {inManga} from '/library/themes/inked/kit.js';

export const meta = {duration: 3.4, live: true, over: true};
export {defaults};
export const mount = inManga(drawn);
