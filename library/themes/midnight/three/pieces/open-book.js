// A book comes in, opens, and the user's pictures are its pages. A full screen.
// Props: images (three: the cover and two pages), title (on the cover), note. times: the book opens.
import {open_book} from '/library/_shared/calm/three.js';
import {solid} from '../../solid.js';

export const meta = {duration: 4.2, opens: true, says: true};
export const {defaults} = open_book;
export const mount = solid(open_book);
