// Three or four goods with their prices; the best one is marked. A full screen.
// Props: images (one for each), title, items ({label, value}), best (its number, 0 for none). times: each of them, then the best.
import {showcase} from '/library/_shared/calm/text.js';
import {make} from '../../kit.js';

export const meta = {duration: 4.6, says: true, live: true};
export const {defaults} = showcase;
export const mount = make(showcase);
