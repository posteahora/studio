// Two or three facts side by side. Under the face.
// Props: items ({label, value}). times: each fact.
// Drawn by the theme Comic, which knows this page too (library/themes/inked/overlays/pieces/facts.js).
import {defaults, mount as drawn} from '/library/themes/inked/overlays/pieces/facts.js';
import {inManga} from '/library/themes/inked/kit.js';

export const meta = {duration: 3.4, live: true, over: true};
export {defaults};
export const mount = inManga(drawn);
