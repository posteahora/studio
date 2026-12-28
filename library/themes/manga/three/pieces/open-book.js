// A comic book comes in, opens, and the user's pictures are its pages. A full screen.
// Props: images (three: the cover and two pages), title (on the cover), note. times: the book opens.
// Drawn by the theme Comic, which knows this page too (library/themes/inked/three/pieces/open-book.js).
import {defaults, mount as drawn} from '/library/themes/inked/three/pieces/open-book.js';
import {solidInManga} from '/library/themes/inked/solid.js';

export const meta = {duration: 4.2, opens: true, says: true};
export {defaults};
export const mount = solidInManga(drawn);
