// What a thing costs, line by line, and the sum. A full screen.
// Props: title, items ({label, value}, two to five), unit, total (the word for the sum). times: each line, then the sum.
import {bill} from '/library/_shared/calm/d3.js';
import {make} from '../../kit.js';

export const meta = {duration: 4.6, opens: true, says: true, live: true};
export const {defaults} = bill;
export const mount = make(bill);
