// A new word, how it sounds, what it means and the word in a sentence. A full screen.
// Props: word, sound (may be left out), meaning, example. times: the word, its meaning, the example.
import {word_card} from '/library/_shared/calm/text.js';
import {make} from '../../kit.js';

export const meta = {duration: 4.4, says: true, live: true};
export const {defaults} = word_card;
export const mount = make(word_card);
