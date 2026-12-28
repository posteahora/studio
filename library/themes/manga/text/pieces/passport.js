// A flat, a car or a course at a glance: its picture, its price and three or four facts. A full screen.
// Props: images (one), title, price, items ({label, value}). times: the price, then the facts.
// Drawn by the theme Comic, which knows this page too (library/themes/inked/text/pieces/passport.js).
import {defaults, mount as drawn} from '/library/themes/inked/text/pieces/passport.js';
import {inManga} from '/library/themes/inked/kit.js';

export const meta = {duration: 4.6, live: true, says: true};
export {defaults};
export const mount = inManga(drawn);
