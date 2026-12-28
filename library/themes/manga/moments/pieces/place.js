// Where it happens: the place drawn over the whole frame, the speaker in a round window. A full screen.
// Props: images (one: the place), place, note. times: the place is named.
// Drawn by the theme Comic, which knows this page too (library/themes/inked/moments/pieces/place.js).
import {defaults, mount as drawn} from '/library/themes/inked/moments/pieces/place.js';
import {inManga} from '/library/themes/inked/kit.js';

export const meta = {duration: 3.4, live: true, opens: true, shot: true, person: true, says: true};
export {defaults};
export const mount = inManga(drawn);
