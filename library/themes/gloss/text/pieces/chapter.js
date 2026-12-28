// The next part of the video: its number, its name and one picture. A full screen, short.
// Props: images (one), number, label (the word before the number: Part, Lesson, Day), title (one to four words). times: when the name is said.
import {chapter} from '/library/_shared/calm/text.js';
import {make} from '../../kit.js';

export const meta = {duration: 2.8, says: true, live: true};
export const {defaults} = chapter;
export const mount = make(chapter);
