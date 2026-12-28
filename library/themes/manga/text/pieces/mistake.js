// The words people use and the words to use in their place: the first are struck out, the second take over. A full screen.
// Props: wrong, right (three to seven words each). times: when the wrong and the right words are said.
// Drawn by the theme Comic, which knows this page too (library/themes/inked/text/pieces/mistake.js).
import {defaults, mount as drawn} from '/library/themes/inked/text/pieces/mistake.js';
import {inManga} from '/library/themes/inked/kit.js';

export const meta = {duration: 4.2, live: true, says: true};
export {defaults};
export const mount = inManga(drawn);
