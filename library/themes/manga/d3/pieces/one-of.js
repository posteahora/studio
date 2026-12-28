// So many out of ten, as a row of faces: the ones who do and the ones who do not. A full screen.
// Props: value, of (up to 12), label. times: the figure.
// Drawn by the theme Comic, which knows this page too (library/themes/inked/d3/pieces/one-of.js).
import {defaults, mount as drawn} from '/library/themes/inked/d3/pieces/one-of.js';
import {inManga} from '/library/themes/inked/kit.js';

export const meta = {duration: 3.8, live: true, opens: true, says: true};
export {defaults};
export const mount = inManga(drawn);
