// The speaker as a hero of the story: the window, the name and what they are good at. A full screen.
// Props: name, role, items (two or three {label, value}, out of ten). times: the name, then each mark.
// Drawn by the theme Comic, which knows this page too (library/themes/inked/moments/pieces/hero-card.js).
import {defaults, mount as drawn} from '/library/themes/inked/moments/pieces/hero-card.js';
import {inManga} from '/library/themes/inked/kit.js';

export const meta = {duration: 4.2, live: true, opens: true, shot: true, person: true, says: true};
export {defaults};
export const mount = inManga(drawn);
