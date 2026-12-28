// A question to the viewer with two to four answers; the right one, if there is one, lights up. A full screen.
// Props: question (three to seven words), items (the answers), right (its number, 0 for a question to all). times: each answer, then the right one.
// Drawn by the theme Comic, which knows this page too (library/themes/inked/text/pieces/question.js).
import {defaults, mount as drawn} from '/library/themes/inked/text/pieces/question.js';
import {inManga} from '/library/themes/inked/kit.js';

export const meta = {duration: 4.6, live: true, says: true};
export {defaults};
export const mount = inManga(drawn);
