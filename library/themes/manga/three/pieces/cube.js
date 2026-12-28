// A cube turns a new side with every point: a picture of the user's and its name. A full screen.
// Props: images (three or four), title, names (three or four). times: each side.
// Drawn by the theme Comic, which knows this page too (library/themes/inked/three/pieces/cube.js).
import {defaults, mount as drawn} from '/library/themes/inked/three/pieces/cube.js';
import {solidInManga} from '/library/themes/inked/solid.js';

export const meta = {duration: 4.4, opens: true, says: true};
export {defaults};
export const mount = solidInManga(drawn);
