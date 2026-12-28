// A prize and what to do to win it. A full screen.
// Props: images (one: the prize), title, items (two or three things to do), note (when the winner is named). times: each thing to do.
// Drawn by the theme Comic, which knows this page too (library/themes/inked/text/pieces/giveaway.js).
import {defaults, mount as drawn} from '/library/themes/inked/text/pieces/giveaway.js';
import {inManga} from '/library/themes/inked/kit.js';

export const meta = {duration: 4.8, live: true, says: true};
export {defaults};
export const mount = inManga(drawn);
