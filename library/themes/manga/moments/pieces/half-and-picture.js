// The speaker above, a picture of the user's below, split by a slanted gutter; a line on each. A full screen.
// Props: images (one), one (about the speaker), two (about the picture). times: the picture.
// Drawn by the theme Comic, which knows this page too (library/themes/inked/moments/pieces/half-and-picture.js).
import {defaults, mount as drawn} from '/library/themes/inked/moments/pieces/half-and-picture.js';
import {inManga} from '/library/themes/inked/kit.js';

export const meta = {duration: 3.8, live: true, opens: true, shot: true, person: true, says: true};
export {defaults};
export const mount = inManga(drawn);
