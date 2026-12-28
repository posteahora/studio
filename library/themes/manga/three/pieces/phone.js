// A thick phone turns to the viewer with the user's picture or reel on it, and signs jump out of it. A full screen.
// Props: images (one), title, note, signs (up to three). times: the signs.
// Drawn by the theme Comic, which knows this page too (library/themes/inked/three/pieces/phone.js).
import {defaults, mount as drawn} from '/library/themes/inked/three/pieces/phone.js';
import {solidInManga} from '/library/themes/inked/solid.js';

export const meta = {duration: 4, opens: true, says: true};
export {defaults};
export const mount = solidInManga(drawn);
