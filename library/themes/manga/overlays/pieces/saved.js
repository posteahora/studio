// Save this one: a flag that is pressed into the corner. Under the face.
// Props: text, note. times: when it is said.
// Drawn by the theme Comic, which knows this page too (library/themes/inked/overlays/pieces/saved.js).
import {defaults, mount as drawn} from '/library/themes/inked/overlays/pieces/saved.js';
import {inManga} from '/library/themes/inked/kit.js';

export const meta = {duration: 3.2, live: true, over: true};
export {defaults};
export const mount = inManga(drawn);
