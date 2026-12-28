// Short words in balloons that pop up round the head: doubts, questions, what people say. Behind the back.
// Props: items (three to five, one or two words each). times: each of them.
// Drawn by the theme Comic, which knows this page too (library/themes/inked/overlays/pieces/around-words.js).
import {defaults, mount as drawn} from '/library/themes/inked/overlays/pieces/around-words.js';
import {inManga} from '/library/themes/inked/kit.js';

export const meta = {duration: 3.4, live: true, over: true, wraps: true, person: true, says: true};
export {defaults};
export const mount = inManga(drawn);
