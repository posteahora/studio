// One share of a whole as a round picture that fills. A full screen.
// Props: value (per cent), label, note. times: the figure.
// Drawn by the theme Comic, which knows this page too (library/themes/inked/d3/pieces/ring.js).
import {defaults, mount as drawn} from '/library/themes/inked/d3/pieces/ring.js';
import {inManga} from '/library/themes/inked/kit.js';

export const meta = {duration: 3.8, live: true, opens: true, says: true};
export {defaults};
export const mount = inManga(drawn);
