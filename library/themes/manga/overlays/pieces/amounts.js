// How much of what: a short table for a recipe or an estimate. Under the face.
// Props: items (up to four {label, value}). times: each row.
// Drawn by the theme Comic, which knows this page too (library/themes/inked/overlays/pieces/amounts.js).
import {defaults, mount as drawn} from '/library/themes/inked/overlays/pieces/amounts.js';
import {inManga} from '/library/themes/inked/kit.js';

export const meta = {duration: 3.6, live: true, over: true};
export {defaults};
export const mount = inManga(drawn);
