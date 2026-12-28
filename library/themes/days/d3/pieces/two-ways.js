// Two roads from one start: what happens with each. A full screen.
// Props: title, items (two {label, value}), start, unit. times: the first road, the second.
import {two_ways} from '/library/_shared/calm/d3.js';
import {make} from '../../kit.js';

export const meta = {duration: 4.2, opens: true, says: true, live: true};
export const {defaults} = two_ways;
export const mount = make(two_ways);
