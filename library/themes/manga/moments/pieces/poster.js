// A poster with the drawn speaker, pasted on a wall: Wanted, Today, On stage. A full screen.
// Props: title (a word), name, value (a sum or a date). times: the title, the sum.
// Drawn by the theme Comic, which knows this page too (library/themes/inked/moments/pieces/poster.js).
import {defaults, mount as drawn} from '/library/themes/inked/moments/pieces/poster.js';
import {inManga} from '/library/themes/inked/kit.js';

export const meta = {duration: 3.6, live: true, opens: true, shot: true, person: true, says: true};
export {defaults};
export const mount = inManga(drawn);
