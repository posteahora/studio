// A question to the viewer with two to four answers; the right one, if there is one, lights up. A full screen.
// Props: question (three to seven words), items (the answers), right (its number, 0 for a question to all). times: each answer, then the right one.
import {question} from '/library/_shared/calm/text.js';
import {make} from '../../kit.js';

export const meta = {duration: 4.6, says: true, live: true};
export const {defaults} = question;
export const mount = make(question);
