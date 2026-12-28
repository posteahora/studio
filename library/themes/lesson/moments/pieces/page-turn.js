// The user's pictures change one after the other over the whole frame, a line under each, the speaker in a corner. A full screen.
// Props: images (three or four), title, items (a line for each page, may be left out). times: each page.
import {page_turn} from '/library/_shared/calm/moments.js';
import {make} from '../../kit.js';

export const meta = {duration: 4.4, opens: true, says: true, live: true, shot: true, person: true};
export const {defaults} = page_turn;
export const mount = make(page_turn);
