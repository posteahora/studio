// Where it is: a pin that drops, the name and the address. Under the face, or over the head with top: true.
// Props: name, address, top.
// Drawn by the theme Comic, which knows this page too (library/themes/inked/overlays/pieces/place.js).
import {defaults, mount as drawn} from '/library/themes/inked/overlays/pieces/place.js';
import {inManga} from '/library/themes/inked/kit.js';

export const meta = {duration: 3.2, live: true, over: true};
export {defaults};
export const mount = inManga(drawn);
