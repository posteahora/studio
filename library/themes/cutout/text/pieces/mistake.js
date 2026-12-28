// The words people use and the words to use in their place: the first are struck out, the second take over. A full screen.
// Props: wrong, right (three to seven words each). times: when the wrong and the right words are said.
import {mistake} from '/library/_shared/calm/text.js';
import {make} from '../../kit.js';

export const meta = {duration: 4.2, says: true, live: true};
export const {defaults} = mistake;
export const mount = make(mistake);
