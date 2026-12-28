// Houses of a drawn city grow to the size of each figure. A full screen.
// Props: title, items (three to five [name, value, words of the value]). times: each house.
// Drawn by the theme Comic, which knows this page too (library/themes/inked/three/pieces/skyline.js).
import {defaults, mount as drawn} from '/library/themes/inked/three/pieces/skyline.js';
import {solidInManga} from '/library/themes/inked/solid.js';

export const meta = {duration: 4.2, opens: true, says: true};
export {defaults};
export const mount = solidInManga(drawn);
