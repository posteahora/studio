// How a sum grows until it reaches a goal. A full screen.
// Props: title, items ({label, value}, three to seven), goal, unit. times: the goal is reached.
import {savings} from '/library/_shared/calm/d3.js';
import {make} from '../../kit.js';

export const meta = {duration: 4.4, opens: true, says: true, live: true};
export const {defaults} = savings;
export const mount = make(savings);
