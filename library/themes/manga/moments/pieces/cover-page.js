// The title of the video with the speaker on the cover: drawn in ink before a drawn place, or half of the frame drawn and half filmed.
// Props: images (one: the place behind the speaker), title (two to four words), second (the second row, may be left out). times: when the title is said.
// Drawn by the theme Comic, which knows this page too (library/themes/inked/moments/pieces/cover-page.js).
import {defaults, mount as drawn} from '/library/themes/inked/moments/pieces/cover-page.js';
import {inManga} from '/library/themes/inked/kit.js';

export const meta = {duration: 3.6, live: true, opens: true, shot: true, person: true, says: true};
export {defaults};
export const mount = inManga(drawn);
