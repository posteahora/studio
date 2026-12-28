// One figure as large as the frame, with what it counts. A full screen.
// Props: value ("+38", "12 %"), label (one or two words), note (a few words). times: when the figure is said.
// Drawn by the theme Comic, which knows this page too (library/themes/inked/text/pieces/number.js).
import {defaults, mount as drawn} from '/library/themes/inked/text/pieces/number.js';
import {inManga} from '/library/themes/inked/kit.js';

export const meta = {duration: 3.6, live: true, says: true};
export {defaults};
export const mount = inManga(drawn);
