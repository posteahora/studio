// Ideas laid out on two scales, so that the best corner is seen. A full screen.
// Props: title, ends (left, right, bottom, top), items ({label, x, y}, 0 to 10), best (its number). times: each idea.
// Drawn by the theme Comic, which knows this page too (library/themes/inked/d3/pieces/map-of-ideas.js).
import {defaults, mount as drawn} from '/library/themes/inked/d3/pieces/map-of-ideas.js';
import {inManga} from '/library/themes/inked/kit.js';

export const meta = {duration: 4.4, live: true, opens: true, says: true};
export {defaults};
export const mount = inManga(drawn);
