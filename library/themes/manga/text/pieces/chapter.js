// The next part of the video as the cover of an issue: its number, its name and one picture. A full screen, short.
// Props: images (one), number, label (the word before the number: Part, Lesson, Day), title (one to four words). times: when the name is said.
// Drawn by the theme Comic, which knows this page too (library/themes/inked/text/pieces/chapter.js).
import {defaults, mount as drawn} from '/library/themes/inked/text/pieces/chapter.js';
import {inManga} from '/library/themes/inked/kit.js';

export const meta = {duration: 2.8, live: true, says: true};
export {defaults};
export const mount = inManga(drawn);
