// A question with two answers for the viewers. Under the face.
// Props: question, answers (two).
// Drawn by the theme Comic, which knows this page too (library/themes/inked/overlays/pieces/choice.js).
import {defaults, mount as drawn} from '/library/themes/inked/overlays/pieces/choice.js';
import {inManga} from '/library/themes/inked/kit.js';

export const meta = {duration: 3.6, live: true, over: true};
export {defaults};
export const mount = inManga(drawn);
