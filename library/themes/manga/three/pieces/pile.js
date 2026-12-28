// Issues fall on a pile, one for each thing done; the figure lands on top. A full screen.
// Props: images (the covers), value, label. times: the figure.
// Drawn by the theme Comic, which knows this page too (library/themes/inked/three/pieces/pile.js).
import {defaults, mount as drawn} from '/library/themes/inked/three/pieces/pile.js';
import {solidInManga} from '/library/themes/inked/solid.js';

export const meta = {duration: 3.8, opens: true, says: true};
export {defaults};
export const mount = solidInManga(drawn);
