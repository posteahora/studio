// The thing in the way as a villain with its strength running out. Over the head.
// Props: name, left (how much of it is left, 0 to 1). times: when it is hit.
// Drawn by the theme Comic, which knows this page too (library/themes/inked/overlays/pieces/villain.js).
import {defaults, mount as drawn} from '/library/themes/inked/overlays/pieces/villain.js';
import {inManga} from '/library/themes/inked/kit.js';

export const meta = {duration: 3.4, live: true, over: true, person: true};
export {defaults};
export const mount = inManga(drawn);
