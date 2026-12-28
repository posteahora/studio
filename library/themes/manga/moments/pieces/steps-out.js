// The speaker steps out of the frame: the drawn cut-out grows past the edge of a panel with a picture behind. A full screen.
// Props: images (one: the place behind), title (one to three words), note. times: the title.
// Drawn by the theme Comic, which knows this page too (library/themes/inked/moments/pieces/steps-out.js).
import {defaults, mount as drawn} from '/library/themes/inked/moments/pieces/steps-out.js';
import {inManga} from '/library/themes/inked/kit.js';

export const meta = {duration: 3.6, live: true, opens: true, shot: true, person: true, says: true};
export {defaults};
export const mount = inManga(drawn);
