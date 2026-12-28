// A program or a site on the screen of a phone, and what it does. A full screen.
// Props: images (one: its screen), title, items (two or three, one to three words each). times: each thing it does.
// Drawn by the theme Comic, which knows this page too (library/themes/inked/text/pieces/app.js).
import {defaults, mount as drawn} from '/library/themes/inked/text/pieces/app.js';
import {inManga} from '/library/themes/inked/kit.js';

export const meta = {duration: 4.6, live: true, says: true};
export {defaults};
export const mount = inManga(drawn);
