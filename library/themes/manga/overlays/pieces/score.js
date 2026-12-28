// A figure that counts up over the head.
// Props: value, label (one to three words). times: when it is said.
// Drawn by the theme Comic, which knows this page too (library/themes/inked/overlays/pieces/score.js).
import {defaults, mount as drawn} from '/library/themes/inked/overlays/pieces/score.js';
import {inManga} from '/library/themes/inked/kit.js';

export const meta = {duration: 3, live: true, over: true, person: true};
export {defaults};
export const mount = inManga(drawn);
