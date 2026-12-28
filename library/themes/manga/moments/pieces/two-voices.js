// The speaker argues with themselves: the same face twice, one side each, a balloon for both. A full screen.
// Props: one, two (short lines). times: each line.
// Drawn by the theme Comic, which knows this page too (library/themes/inked/moments/pieces/two-voices.js).
import {defaults, mount as drawn} from '/library/themes/inked/moments/pieces/two-voices.js';
import {inManga} from '/library/themes/inked/kit.js';

export const meta = {duration: 4, live: true, opens: true, shot: true, person: true, says: true};
export {defaults};
export const mount = inManga(drawn);
