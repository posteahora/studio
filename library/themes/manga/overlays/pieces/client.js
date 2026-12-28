// What a client said, in their own balloon. Under the face.
// Props: name, text (three to eight words), stars (0 for none).
// Drawn by the theme Comic, which knows this page too (library/themes/inked/overlays/pieces/client.js).
import {defaults, mount as drawn} from '/library/themes/inked/overlays/pieces/client.js';
import {inManga} from '/library/themes/inked/kit.js';

export const meta = {duration: 3.6, live: true, over: true};
export {defaults};
export const mount = inManga(drawn);
