// What the speaker thinks but does not say, in a cloud over the shoulder.
// Props: text (two to six words). times: when it is thought.
// Drawn by the theme Comic, which knows this page too (library/themes/inked/overlays/pieces/thinking.js).
import {defaults, mount as drawn} from '/library/themes/inked/overlays/pieces/thinking.js';
import {inManga} from '/library/themes/inked/kit.js';

export const meta = {duration: 3, live: true, over: true, person: true, says: true};
export {defaults};
export const mount = inManga(drawn);
