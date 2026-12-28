// Two pictures of the user's in one frame, split by a slanted cut that runs across. A full screen.
// Props: images (two), names (two), note. times: the second picture.
// Drawn by the theme Comic, which knows this page too (library/themes/inked/text/pieces/before-after.js).
import {defaults, mount as drawn} from '/library/themes/inked/text/pieces/before-after.js';
import {inManga} from '/library/themes/inked/kit.js';

export const meta = {duration: 3.8, live: true, says: true};
export {defaults};
export const mount = inManga(drawn);
