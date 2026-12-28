// One word stands behind the speaker's head, letter by letter. A full screen.
// Props: word (one short word), note. times: the word.
import {word_behind} from '/library/_shared/calm/moments.js';
import {make} from '../../kit.js';

export const meta = {duration: 3.2, opens: true, says: true, live: true, shot: true, person: true};
export const {defaults} = word_behind;
export const mount = make(word_behind);
