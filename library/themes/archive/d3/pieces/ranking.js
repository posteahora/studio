// Places from first to last. A full screen.
// Props: title, items ({label, value}, three to five, best first), unit. times: each place.
import {ranking} from '/library/_shared/calm/d3.js';
import {make} from '../../kit.js';

export const meta = {duration: 4.4, opens: true, says: true, live: true};
export const {defaults} = ranking;
export const mount = make(ranking);
