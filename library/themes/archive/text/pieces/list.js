// A list said one by one. A full screen.
// Props: title (two to four words), items (two to five, one to four words each). times: when each item is said.
import {list} from '/library/_shared/calm/text.js';
import {make} from '../../kit.js';

export const meta = {duration: 4.4, says: true, live: true};
export const {defaults} = list;
export const mount = make(list);
