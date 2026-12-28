// A sentence with a gap and the words to choose from; the right one takes its place. A full screen.
// Props: title, text (with ___ for the gap), items (two or three), right (its number). times: the sentence, then the answer.
import {fill_gap} from '/library/_shared/calm/text.js';
import {make} from '../../kit.js';

export const meta = {duration: 4.6, says: true, live: true};
export const {defaults} = fill_gap;
export const mount = make(fill_gap);
