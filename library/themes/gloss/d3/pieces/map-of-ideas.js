// Ideas laid out on two scales, so that the best corner is seen. A full screen.
// Props: title, ends (left, right, bottom, top), items ({label, x, y}, 0 to 10), best (its number). times: each idea.
import {map_of_ideas} from '/library/_shared/calm/d3.js';
import {make} from '../../kit.js';

export const meta = {duration: 4.4, opens: true, says: true, live: true};
export const {defaults} = map_of_ideas;
export const mount = make(map_of_ideas);
