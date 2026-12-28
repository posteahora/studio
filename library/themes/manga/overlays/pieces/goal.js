// How close a goal is, as a bar with its marks. Under the face.
// Props: label, value, of.
// Drawn by the theme Comic, which knows this page too (library/themes/inked/overlays/pieces/goal.js).
import {defaults, mount as drawn} from '/library/themes/inked/overlays/pieces/goal.js';
import {inManga} from '/library/themes/inked/kit.js';

export const meta = {duration: 3.4, live: true, over: true};
export {defaults};
export const mount = inManga(drawn);
