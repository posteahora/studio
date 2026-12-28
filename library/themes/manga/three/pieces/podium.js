// First, second and third place with the user's pictures on them. A full screen.
// Props: images (three), title, names (three, best first). times: third, second, first.
// Drawn by the theme Comic, which knows this page too (library/themes/inked/three/pieces/podium.js).
import {defaults, mount as drawn} from '/library/themes/inked/three/pieces/podium.js';
import {solidInManga} from '/library/themes/inked/solid.js';

export const meta = {duration: 4.2, opens: true, says: true};
export {defaults};
export const mount = solidInManga(drawn);
