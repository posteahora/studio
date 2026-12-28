// Two figures as two bars, each as long as its value. A full screen.
// Props: title, items (two {label, value}), unit, best. times: the first and the second.
import {duel} from '/library/_shared/calm/d3.js';
import {make} from '../../kit.js';

export const meta = {duration: 4, opens: true, says: true, live: true};
export const {defaults} = duel;
export const mount = make(duel);
