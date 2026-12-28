// So many out of ten, as people in two rows. A full screen.
// Props: value, of (up to 12), label. times: the figure.
import {one_of} from '/library/_shared/calm/d3.js';
import {make} from '../../kit.js';

export const meta = {duration: 3.8, opens: true, says: true, live: true};
export const {defaults} = one_of;
export const mount = make(one_of);
