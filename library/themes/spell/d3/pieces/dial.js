// Where a thing stands between two ends, on a scale of three parts. A full screen.
// Props: title, value (0 to 100), items (the names of the three parts), note. times: the needle stops.
import {dial} from '/library/_shared/calm/d3.js';
import {make} from '../../kit.js';

export const meta = {duration: 4, opens: true, says: true, live: true};
export const {defaults} = dial;
export const mount = make(dial);
