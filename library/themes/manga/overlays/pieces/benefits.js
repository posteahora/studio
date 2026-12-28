// What you get, as signs in bursts that stand round the speaker, behind the back.
// Props: signs (three to five of the kit's signs).
// Drawn by the theme Comic, which knows this page too (library/themes/inked/overlays/pieces/benefits.js).
import {defaults, mount as drawn} from '/library/themes/inked/overlays/pieces/benefits.js';
import {inManga} from '/library/themes/inked/kit.js';

export const meta = {duration: 3.4, live: true, over: true, wraps: true, person: true};
export {defaults};
export const mount = inManga(drawn);
