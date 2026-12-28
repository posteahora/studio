// The main thought, a row at a time, its accent in the strong colour. A full screen.
// Props: text (three to seven words), accent (a word or two of it). times: when the thought starts.
// Drawn by the theme Comic, which knows this page too (library/themes/inked/text/pieces/statement.js).
import {defaults, mount as drawn} from '/library/themes/inked/text/pieces/statement.js';
import {inManga} from '/library/themes/inked/kit.js';

export const meta = {duration: 3.4, live: true, says: true};
export {defaults};
export const mount = inManga(drawn);
