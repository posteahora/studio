// A new word, how it sounds, what it means and the word in a sentence. A full screen.
// Props: word, sound (may be left out), meaning, example. times: the word, its meaning, the example.
// Drawn by the theme Comic, which knows this page too (library/themes/inked/text/pieces/word-card.js).
import {defaults, mount as drawn} from '/library/themes/inked/text/pieces/word-card.js';
import {inManga} from '/library/themes/inked/kit.js';

export const meta = {duration: 4.4, live: true, says: true};
export {defaults};
export const mount = inManga(drawn);
