// The speaker drawn with a storm of rays behind the back: the turn of the story, the strong moment. The world is ink, a word lands.
// Props: word (one or two words), note. times: the word.
// Drawn by the theme Comic, which knows this page too (library/themes/inked/moments/pieces/power-up.js).
import {defaults, mount as drawn} from '/library/themes/inked/moments/pieces/power-up.js';
import {inManga} from '/library/themes/inked/kit.js';

export const meta = {duration: 3, live: true, opens: true, shot: true, person: true, says: true};
export {defaults};
export const mount = inManga(drawn);
