// Two to four stops of a day or a trip on one line. A full screen.
// Props: images (one for each stop), title, items ({label, value}: the stop and its time). times: each stop.
import {route} from '/library/_shared/calm/text.js';
import {make} from '../../kit.js';

export const meta = {duration: 4.8, says: true, live: true};
export const {defaults} = route;
export const mount = make(route);
