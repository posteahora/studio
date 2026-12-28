// Shares or sums side by side as bars; the best one is the strong colour. A full screen.
// Props: title, items ({label, value}, two to five), unit, best (its number). times: the best one.
import {towers} from '/library/_shared/calm/d3.js';
import {make} from '../../kit.js';

export const meta = {duration: 4.2, opens: true, says: true, live: true};
export const {defaults} = towers;
export const mount = make(towers);
