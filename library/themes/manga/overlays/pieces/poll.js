// How people answered, as two bars that fill. Under the face.
// Props: question, items (two {label, value}, in per cent).
// Drawn by the theme Comic, which knows this page too (library/themes/inked/overlays/pieces/poll.js).
import {defaults, mount as drawn} from '/library/themes/inked/overlays/pieces/poll.js';
import {inManga} from '/library/themes/inked/kit.js';

export const meta = {duration: 3.6, live: true, over: true};
export {defaults};
export const mount = inManga(drawn);
