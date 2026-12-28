// Ink lines rush at the speaker's face from every side and a row of words lands. The shot stays filmed.
// Props: words (two to four words). times: when they are said.
// Drawn by the theme Comic, which knows this page too (library/themes/inked/moments/pieces/speed-in.js).
import {defaults, mount as drawn} from '/library/themes/inked/moments/pieces/speed-in.js';
import {inManga} from '/library/themes/inked/kit.js';

export const meta = {duration: 2.4, live: true, opens: true, shot: true, person: true, says: true};
export {defaults};
export const mount = inManga(drawn);
