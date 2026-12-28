// A book and what to take from it: its cover drawn, the ideas one by one. A full screen.
// Props: images (one: the cover), title, author, items (two or three ideas of three to six words). times: each idea.
import {book} from '/library/_shared/calm/text.js';
import {make} from '../../kit.js';

export const meta = {duration: 5, says: true, live: true};
export const {defaults} = book;
export const mount = make(book);
