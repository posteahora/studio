// Cards lie with their backs up and turn over one after the other: what you get. A full screen.
// Props: images, title, names (three, one or two words each). times: each card.
// Drawn by the theme Comic, which knows this page too (library/themes/inked/three/pieces/flip-cards.js).
import {defaults, mount as drawn} from '/library/themes/inked/three/pieces/flip-cards.js';
import {solidInManga} from '/library/themes/inked/solid.js';

export const meta = {duration: 4, opens: true, says: true};
export {defaults};
export const mount = solidInManga(drawn);
