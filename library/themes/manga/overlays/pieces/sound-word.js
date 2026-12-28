// A loud word drawn beside the head: Boom, Click, Ta-da. A short accent on something said.
// Props: word, side (left or right). times: when it sounds.
// Drawn by the theme Comic, which knows this page too (library/themes/inked/overlays/pieces/sound-word.js).
import {defaults, mount as drawn} from '/library/themes/inked/overlays/pieces/sound-word.js';
import {inManga} from '/library/themes/inked/kit.js';

export const meta = {duration: 1.6, live: true, over: true, person: true, says: true};
export {defaults};
export const mount = inManga(drawn);
