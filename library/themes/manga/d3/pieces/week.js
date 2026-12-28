// Seven days or hours: which one is the strongest. A full screen.
// Props: title, items ({label, value}, up to seven), best (its number), note. times: the strongest.
// Drawn by the theme Comic, which knows this page too (library/themes/inked/d3/pieces/week.js).
import {defaults, mount as drawn} from '/library/themes/inked/d3/pieces/week.js';
import {inManga} from '/library/themes/inked/kit.js';

export const meta = {duration: 4, live: true, opens: true, says: true};
export {defaults};
export const mount = inManga(drawn);
