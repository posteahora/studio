// Two or three offers side by side with their price; one is recommended. A full screen.
// Props: title, items ({label, price, value}: value is how many of `of` things are in it), of, best. times: each offer, then the best.
import {plans} from '/library/_shared/calm/d3.js';
import {make} from '../../kit.js';

export const meta = {duration: 4.6, opens: true, says: true, live: true};
export const {defaults} = plans;
export const mount = make(plans);
