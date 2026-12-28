// What happens when: three or four stops down one line. A full screen.
// Props: title, items ({label, value}: what, when). times: each stop.
import {plan} from '/library/_shared/calm/d3.js';
import {make} from '../../kit.js';

export const meta = {duration: 4.4, opens: true, says: true, live: true};
export const {defaults} = plan;
export const mount = make(plan);
