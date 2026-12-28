// The camera flies through panels that hang one behind the other, a picture of the user's in each. A full screen.
// Props: images (four to six), title. times: the title.
// Drawn by the theme Comic, which knows this page too (library/themes/inked/three/pieces/through-panels.js).
import {defaults, mount as drawn} from '/library/themes/inked/three/pieces/through-panels.js';
import {solidInManga} from '/library/themes/inked/solid.js';

export const meta = {duration: 4, opens: true, says: true};
export {defaults};
export const mount = solidInManga(drawn);
