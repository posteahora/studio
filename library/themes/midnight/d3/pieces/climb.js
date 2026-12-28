// A figure that grows from month to month: one line that climbs, its last point marked. A full screen.
// Props: title, items ({label, value}, three to six), unit. times: the last one.
import {climb} from '/library/_shared/calm/d3.js';
import {make} from '../../kit.js';

export const meta = {duration: 4.2, opens: true, says: true, live: true};
export const {defaults} = climb;
export const mount = make(climb);
