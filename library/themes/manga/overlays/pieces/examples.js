// Two or three pictures of the user's, thrown on the shot like cards. Under the face.
// Props: images (two or three), labels (one for each, may be left out). times: each picture.
// Drawn by the theme Comic, which knows this page too (library/themes/inked/overlays/pieces/examples.js).
import {defaults, mount as drawn} from '/library/themes/inked/overlays/pieces/examples.js';
import {inManga} from '/library/themes/inked/kit.js';

export const meta = {duration: 3.6, live: true, over: true};
export {defaults};
export const mount = inManga(drawn);
