// What not to do, in a burst that shakes. Under the face.
// Props: title (a word), text (three to seven words).
// Drawn by the theme Comic, which knows this page too (library/themes/inked/overlays/pieces/warning.js).
import {defaults, mount as drawn} from '/library/themes/inked/overlays/pieces/warning.js';
import {inManga} from '/library/themes/inked/kit.js';

export const meta = {duration: 3.4, live: true, over: true};
export {defaults};
export const mount = inManga(drawn);
