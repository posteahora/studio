// One large word stands behind the drawn speaker, letter by letter. A full screen.
// Props: word (one short word), note. times: the word.
// Drawn by the theme Comic, which knows this page too (library/themes/inked/moments/pieces/word-behind.js).
import {defaults, mount as drawn} from '/library/themes/inked/moments/pieces/word-behind.js';
import {inManga} from '/library/themes/inked/kit.js';

export const meta = {duration: 3.2, live: true, opens: true, shot: true, person: true, says: true};
export {defaults};
export const mount = inManga(drawn);
