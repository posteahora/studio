// The drawing freezes on the speaker and the arrow of the next issue comes in. For the end or a cut to the next part.
// Props: title (the words on the arrow), note. times: the arrow.
// Drawn by the theme Comic, which knows this page too (library/themes/inked/moments/pieces/to-be-continued.js).
import {defaults, mount as drawn} from '/library/themes/inked/moments/pieces/to-be-continued.js';
import {inManga} from '/library/themes/inked/kit.js';

export const meta = {duration: 2.8, live: true, opens: true, shot: true, person: true, says: true, freeze: true};
export {defaults};
export const mount = inManga(drawn);
