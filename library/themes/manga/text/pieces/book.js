// A book and what to take from it: its cover drawn, the ideas one by one. A full screen.
// Props: images (one: the cover), title, author, items (two or three ideas of three to six words). times: each idea.
// Drawn by the theme Comic, which knows this page too (library/themes/inked/text/pieces/book.js).
import {defaults, mount as drawn} from '/library/themes/inked/text/pieces/book.js';
import {inManga} from '/library/themes/inked/kit.js';

export const meta = {duration: 5, live: true, says: true};
export {defaults};
export const mount = inManga(drawn);
