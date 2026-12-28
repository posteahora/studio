// A phrase in its own language and what it means, in two balloons. Under the face.
// Props: text, meaning. times: the phrase, the meaning.
// Drawn by the theme Comic, which knows this page too (library/themes/inked/overlays/pieces/translation.js).
import {defaults, mount as drawn} from '/library/themes/inked/overlays/pieces/translation.js';
import {inManga} from '/library/themes/inked/kit.js';

export const meta = {duration: 3.6, live: true, over: true, says: true};
export {defaults};
export const mount = inManga(drawn);
