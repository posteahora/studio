// A question with two answers for the viewers. Under the face.
// Props: question, answers (two).
import {choice} from '/library/_shared/calm/overlays.js';
import {make} from '../../kit.js';

export const meta = {duration: 3.6, over: true, live: true};
export const {defaults} = choice;
export const mount = make(choice);
