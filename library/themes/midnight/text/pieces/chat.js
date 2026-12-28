// Two people talk: two to four lines, one side and the other, the answer in the colour. A full screen.
// Props: images (one or two: who talks, may be left out), title, items (the lines in turn), names (two). times: each line.
import {chat} from '/library/_shared/calm/text.js';
import {make} from '../../kit.js';

export const meta = {duration: 5.2, says: true, live: true};
export const {defaults} = chat;
export const mount = make(chat);
