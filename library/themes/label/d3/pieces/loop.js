// Steps that lead back to the first one. A full screen.
// Props: title, items (three to five), label (how often). times: each step.
import {loop} from '/library/_shared/calm/d3.js';
import {make} from '../../kit.js';

export const meta = {duration: 4.6, opens: true, says: true, live: true};
export const {defaults} = loop;
export const mount = make(loop);
