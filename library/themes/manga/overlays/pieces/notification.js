// A message that has just come, over the head.
// Props: images (one, may be left out), name, text.
// Drawn by the theme Comic, which knows this page too (library/themes/inked/overlays/pieces/notification.js).
import {defaults, mount as drawn} from '/library/themes/inked/overlays/pieces/notification.js';
import {inManga} from '/library/themes/inked/kit.js';

export const meta = {duration: 3.2, live: true, over: true, person: true};
export {defaults};
export const mount = inManga(drawn);
