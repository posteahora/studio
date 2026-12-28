// How many times more one thing gives than another: one block against a row of them. A full screen.
// Props: title, value (two to eight), items (two {label}). times: the first, the second.
import {times_more} from '/library/_shared/calm/d3.js';
import {make} from '../../kit.js';

export const meta = {duration: 4.2, opens: true, says: true, live: true};
export const {defaults} = times_more;
export const mount = make(times_more);
