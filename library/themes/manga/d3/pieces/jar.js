// How much of a whole is taken, as a glass that fills. A full screen.
// Props: value (per cent), label, note. times: the figure.
// Drawn by the theme Comic, which knows this page too (library/themes/inked/d3/pieces/jar.js).
import {defaults, mount as drawn} from '/library/themes/inked/d3/pieces/jar.js';
import {inManga} from '/library/themes/inked/kit.js';

export const meta = {duration: 4, live: true, opens: true, says: true};
export {defaults};
export const mount = inManga(drawn);
