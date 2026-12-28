// A program with its picture, stars and a button. Under the face.
// Props: images (one: its icon), name, text, stars, button.
// Drawn by the theme Comic, which knows this page too (library/themes/inked/overlays/pieces/app-card.js).
import {defaults, mount as drawn} from '/library/themes/inked/overlays/pieces/app-card.js';
import {inManga} from '/library/themes/inked/kit.js';

export const meta = {duration: 3.6, live: true, over: true};
export {defaults};
export const mount = inManga(drawn);
