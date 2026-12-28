// A short word falls letter by letter, each on a thick block. A full screen.
// Props: word (three to eight letters), note. times: the word, the note.
// Drawn by the theme Comic, which knows this page too (library/themes/inked/three/pieces/letter-blocks.js).
import {defaults, mount as drawn} from '/library/themes/inked/three/pieces/letter-blocks.js';
import {solidInManga} from '/library/themes/inked/solid.js';

export const meta = {duration: 3.4, opens: true, says: true};
export {defaults};
export const mount = solidInManga(drawn);
