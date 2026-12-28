// From one figure to another with an arrow that climbs. Under the face.
// Props: from, to, label. times: the second figure.
// Drawn by the theme Comic, which knows this page too (library/themes/inked/overlays/pieces/growth.js).
import {defaults, mount as drawn} from '/library/themes/inked/overlays/pieces/growth.js';
import {inManga} from '/library/themes/inked/kit.js';

export const meta = {duration: 3.4, live: true, over: true};
export {defaults};
export const mount = inManga(drawn);
