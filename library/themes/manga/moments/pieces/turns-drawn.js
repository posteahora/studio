// The shot turns into a drawing along a slanted edge, holds with one loud word and turns back. The speaker keeps talking.
// Props: word (one or two words). times: when the word is said.
// Drawn by the theme Comic, which knows this page too (library/themes/inked/moments/pieces/turns-drawn.js).
import {defaults, mount as drawn} from '/library/themes/inked/moments/pieces/turns-drawn.js';
import {inManga} from '/library/themes/inked/kit.js';

export const meta = {duration: 3.4, live: true, opens: true, shot: true, person: true, says: true};
export {defaults};
export const mount = inManga(drawn);
