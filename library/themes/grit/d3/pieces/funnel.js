// How many are left at each step: bars that grow shorter. A full screen.
// Props: title, items ({label, value}, three or four). times: each step.
import {funnel} from '/library/_shared/calm/d3.js';
import {make} from '../../kit.js';

export const meta = {duration: 4.4, opens: true, says: true, live: true};
export const {defaults} = funnel;
export const mount = make(funnel);
