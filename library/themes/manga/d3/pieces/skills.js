// Marks out of ten for several things. A full screen.
// Props: title, items ({label, value}, two to five), of. times: each mark.
// Drawn by the theme Comic, which knows this page too (library/themes/inked/d3/pieces/skills.js).
import {defaults, mount as drawn} from '/library/themes/inked/d3/pieces/skills.js';
import {inManga} from '/library/themes/inked/kit.js';

export const meta = {duration: 4.2, live: true, opens: true, says: true};
export {defaults};
export const mount = inManga(drawn);
