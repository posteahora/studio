// The end of the video: what is ready and what to do now. A full screen.
// Props: title (two to four words), label (what it is), button (one to three words). times: when the title and the button are said.
// Drawn by the theme Comic, which knows this page too (library/themes/inked/text/pieces/finish.js).
import {defaults, mount as drawn} from '/library/themes/inked/text/pieces/finish.js';
import {inManga} from '/library/themes/inked/kit.js';

export const meta = {duration: 3.6, live: true, says: true, shot: true, person: true};
export {defaults};
export const mount = inManga(drawn);
