// A box shakes, its lid flies off and the user's picture jumps out on a burst. A full screen.
// Props: images (one), title, note. times: the box opens.
// Drawn by the theme Comic, which knows this page too (library/themes/inked/three/pieces/surprise.js).
import {defaults, mount as drawn} from '/library/themes/inked/three/pieces/surprise.js';
import {solidInManga} from '/library/themes/inked/solid.js';

export const meta = {duration: 3.8, opens: true, says: true};
export {defaults};
export const mount = solidInManga(drawn);
