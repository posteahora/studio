// Two things against each other; the one you pick wins. Under the face.
// Props: names (two), pick (1 or 2, 0 for neither). times: the pick.
// Drawn by the theme Comic, which knows this page too (library/themes/inked/overlays/pieces/versus-small.js).
import {defaults, mount as drawn} from '/library/themes/inked/overlays/pieces/versus-small.js';
import {inManga} from '/library/themes/inked/kit.js';

export const meta = {duration: 3.2, live: true, over: true};
export {defaults};
export const mount = inManga(drawn);
