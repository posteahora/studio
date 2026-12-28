// Two people talk: two to four lines in balloons, one side and the other. A full screen.
// Props: images (one or two: who talks, may be left out), title, items (the lines in turn), names (two). times: each line.
// Drawn by the theme Comic, which knows this page too (library/themes/inked/text/pieces/chat.js).
import {defaults, mount as drawn} from '/library/themes/inked/text/pieces/chat.js';
import {inManga} from '/library/themes/inked/kit.js';

export const meta = {duration: 5.2, live: true, says: true};
export {defaults};
export const mount = inManga(drawn);
