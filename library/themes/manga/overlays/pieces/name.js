// Who is speaking: the name and the trade, under the face.
// Props: name, role (what they do), sign (one of the kit's signs, may be left out).
// Drawn by the theme Comic, which knows this page too (library/themes/inked/overlays/pieces/name.js).
import {defaults, mount as drawn} from '/library/themes/inked/overlays/pieces/name.js';
import {inManga} from '/library/themes/inked/kit.js';

export const meta = {duration: 3.2, live: true, over: true};
export {defaults};
export const mount = inManga(drawn);
