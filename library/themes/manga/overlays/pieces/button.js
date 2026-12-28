// What to do now, as a button that is pressed. Under the face.
// Props: text (one to three words), note, sign. times: when it is said.
// Drawn by the theme Comic, which knows this page too (library/themes/inked/overlays/pieces/button.js).
import {defaults, mount as drawn} from '/library/themes/inked/overlays/pieces/button.js';
import {inManga} from '/library/themes/inked/kit.js';

export const meta = {duration: 3.2, live: true, over: true};
export {defaults};
export const mount = inManga(drawn);
