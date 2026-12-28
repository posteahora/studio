// A sentence with a gap and the words to choose from; the right one flies in. A full screen.
// Props: title, text (with ___ for the gap), items (two or three), right (its number). times: the sentence, then the answer.
// Drawn by the theme Comic, which knows this page too (library/themes/inked/text/pieces/fill-gap.js).
import {defaults, mount as drawn} from '/library/themes/inked/text/pieces/fill-gap.js';
import {inManga} from '/library/themes/inked/kit.js';

export const meta = {duration: 4.6, live: true, says: true};
export {defaults};
export const mount = inManga(drawn);
